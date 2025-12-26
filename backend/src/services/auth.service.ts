import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/user.model";
// import admin from "firebase-admin";
import { firebaseAdmin } from "../config/firebase";
import { ApiError } from "../utils/ApiError";
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
} from "../utils/generateTokens.js";
import { sendVerificationEmail } from "../utils/emailService";
import type { GenericResponse } from "../shared/types";

export const registerWithEmail = async (
    email: string,
    password: string,
    confirmPassword: string
): Promise<GenericResponse<any>> => {
    const existing = await User.findOne({ email });
    if (existing) {
        throw new ApiError(400, "Email is already registered");
    }

    if (password !== confirmPassword) {
        throw new ApiError(400, "Password does not match");
    }

    const hashed = await bcrypt.hash(password, 10);

    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const user = await User.create({
        email,
        password: hashed,
        authProvider: "email",
        isVerified: false,
        verificationToken,
        verificationTokenExpires,
    });

    try {
        await sendVerificationEmail(email, verificationToken);
    } catch (error) {
        console.error("Failed to send verification email:", error);
    }

    return {
        success: true,
        data: user,
        message:
            "Registration successful! Please check your email to verify your account.",
    };
};

// export const verifyEmail = async (
//     token: string
// ): Promise<GenericResponse<any>> => {
//     const user = await User.findOne({
//         verificationToken: token,
//         verificationTokenExpires: { $gt: new Date() },
//     }).select("-password");

//     if (!user) {
//         throw new ApiError(400, "Invalid or expired verification token");
//     }

//     user.isVerified = true;
//     user.verificationToken = "";
//     user.verificationTokenExpires = new Date(0);
//     await user.save();

//     const accessToken = generateAccessToken(user._id.toString());

//     const refreshToken = generateRefreshToken(user._id.toString());

//     return {
//         success: true,
//         data: {
//             user,
//             accessToken,
//             refreshToken,
//         },
//         message: "Email Verified Successfully.",
//     };
// };

export const verifyEmail = async (
    token: string
): Promise<GenericResponse<any>> => {
    const user = await User.findOne({
        verificationToken: token,
        verificationTokenExpires: { $gt: new Date() },
    }).select("-password");

    if (!user) {
        // Maybe already verified or token messed up
        // We’ll treat this as "already handled" for safety
        throw new ApiError(400, "Invalid or expired verification token");
    }

    const isFirstVerification = !user.isVerified;

    if (isFirstVerification) {
        user.isVerified = true;
        user.verificationToken = "";
        user.verificationTokenExpires = null;
        await user.save();
    }

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    return {
        success: true,
        data: {
            user,
            accessToken,
            refreshToken,
        },
        message: isFirstVerification
            ? "Email Verified Successfully."
            : "Email already verified.",
    };
};

export const resendVerificationEmail = async (
    email: string
): Promise<GenericResponse<any>> => {
    const user = await User.findOne({ email }).select("-password");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    if (user.isVerified) {
        throw new ApiError(400, "Email is already verified");
    }

    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    user.verificationToken = verificationToken;
    user.verificationTokenExpires = verificationTokenExpires;
    await user.save();

    await sendVerificationEmail(email, verificationToken);

    return {
        success: true,
        data: user,
        message: "Verification email sent successfully",
    };
};

export const loginWithEmail = async (
    email: string,
    password: string
): Promise<GenericResponse<any>> => {
    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail });

    if (!user || !user.password) {
        throw new ApiError(400, "Invalid email or password");
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new ApiError(400, "Invalid email or password");
    }

    // Require email verification
    if (!user.isVerified) {
        throw new ApiError(
            403,
            "Please verify your email before logging in"
        );
    }

    // Generate tokens
    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    // Remove password from response
    const sanitizedUser = user.toObject();
    delete sanitizedUser.password;

    return {
        success: true,
        data: {
            user: sanitizedUser,
            accessToken,
            refreshToken,
        },
        message: "Login Successful.",
    };
};

export const googleAuth = async (
    idToken: string
): Promise<GenericResponse<any>> => {
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(idToken);
    const { uid, email } = decodedToken;

    let user = await User.findOne({ googleId: uid }).select("-password");

    if (!user) {
        user = await User.create({
            googleId: uid,
            email: email as string,
            authProvider: "google",
            isVerified: true,
            isProfileComplete: false,
        });
    }

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    return {
        success: true,
        data: {
            user,
            accessToken,
            refreshToken,
        },
        message: "Google Login Successfull.",
    };
};

export const phoneAuth = async (
    idToken: string
): Promise<GenericResponse<any>> => {
    const decoded = await firebaseAdmin.auth().verifyIdToken(idToken);
    const { uid, phone_number } = decoded;

    let user = await User.findOne({ phoneId: uid }).select("-password");

    if (!user) {
        user = await User.create({
            phoneId: uid,
            phone: phone_number as string,
            authProvider: "phone",
            isVerified: true,
            phoneVerified: true,
            isProfileComplete: false,
        });
    }

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    return {
        success: true,
        data: {
            user,
            accessToken,
            refreshToken,
        },
        message: "Phone login/signup successful",
    };
};

export const refreshTokens = async (
    refreshToken: string
): Promise<GenericResponse<any>> => {
    if (!refreshToken) {
        throw new ApiError(401, "Refresh token required");
    }

    let payload;
    try {
        payload = verifyRefreshToken(refreshToken);
    } catch (error) {
        throw new ApiError(401, "Invalid refresh token");
    }

    const user = await User.findById(payload.userId).select("-password");
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const accessToken = generateAccessToken(user._id.toString());
    const newRefreshToken = generateRefreshToken(user._id.toString());

    return {
        success: true,
        data: {
            user,
            accessToken,
            refreshToken: newRefreshToken,
        },
        message: "Refresh tokens generated successfully",
    };
};

export const updateLocation = async (
    userId: string,
    latitude: number,
    longitude: number
): Promise<GenericResponse<any>> => {
    const user = await User.findById(userId).select("-password");
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    user.location = {
        type: "Point",
        coordinates: [longitude, latitude],
    };
    await user.save();
    return {
        success: true,
        data: user,
        message: "Location updated successfully",
    };
};
