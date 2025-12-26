import type { Request, Response } from "express";
import {
    registerWithEmail,
    loginWithEmail,
    refreshTokens,
    verifyEmail,
    resendVerificationEmail,
    googleAuth,
    phoneAuth,
    updateLocation,
} from "../services/auth.service";
import { ApiError } from "../utils/ApiError";
import { handleError } from "../utils/handleError";

export const registerController = async (req: Request, res: Response) => {
    const { email, password, confirmPassword } = req.body;

    try {
        if (!email || !password || !confirmPassword) {
            throw new ApiError(400, "Email and password are required");
        }

        const result = await registerWithEmail(
            email,
            password,
            confirmPassword
        );
        return res.status(201).json(result);
    } catch (error) {
        return handleError(res, error);
    }
};

export const verifyEmailController = async (req: Request, res: Response) => {
    const { token } = req.query;

    console.log("token from auth controller", token);

    try {
        if (!token || typeof token !== "string") {
            // throw new ApiError(400, "Verification token is required");
            return res.status(400).send(`
<html>
  <head>
    <meta charset="utf-8" />
    <title>Invalid Link</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="font-family: Arial; padding: 40px; text-align:center; background:#f8d7da;">
    <h2 style="color:#721c24;">Invalid Or Expired Verification Link</h2>
    <p style="color:#721c24;">This link is invalid or expired.</p>
  </body>
</html>
`);
        }

        // const result = await verifyEmail(token);
        await verifyEmail(token);
        return res.status(200).send(`
<html>
  <head>
    <meta charset="utf-8" />
    <title>Email Verified</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <style>
      body {
        margin: 0;
        padding: 0;
        font-family: Arial;
        background: #f6f6f6;
        text-align: center;
      }
      .container {
        max-width: 500px;
        margin: 60px auto;
        background: white;
        padding: 40px;
        border-radius: 12px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      }
      h2 {
        color: #FF6A13;
      }
      .loader {
        margin: 30px auto;
        width: 50px;
        height: 50px;
        border: 6px solid #ddd;
        border-top: 6px solid #FF6A13;
        border-radius: 50%;
        animation: spin 1.1s linear infinite;
      }
      @keyframes spin {
        100% { transform: rotate(360deg); }
      }
      .small-text {
        margin-top: 25px;
        color: #777;
        font-size: 14px;
      }
    </style>

    <script>
      // Auto redirect after 2 seconds
      setTimeout(function () {
        window.location.href = "gymbuddyapp://email-verified";

      }, 2000);
    </script>
  </head>

  <body>
    <div class="container">
      <h2>Email Verified Successfully 🎉</h2>
      <p>You can now return to the GymBuddy app.</p>
      <div class="loader"></div>
      <p class="small-text">Redirecting you to the app...</p>
    </div>
  </body>
</html>
`);
    } catch (error) {
        console.log("verify email error from auth controller", error);
        return res.status(400).send(`
<html>
  <head>
    <meta charset="utf-8" />
    <title>Invalid Link</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="font-family: Arial; padding: 40px; text-align:center; background:#f8d7da;">
    <h2 style="color:#721c24;">Invalid Or Expired Verification Link</h2>
    <p style="color:#721c24;">This link is invalid or expired. Please request a new one.</p>
  </body>
</html>
`);
    }
};

export const resendVerificationController = async (
    req: Request,
    res: Response
) => {
    const { email } = req.body;

    try {
        if (!email) {
            throw new ApiError(400, "Email is required");
        }

        const result = await resendVerificationEmail(email);
        return res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

export const loginController = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            throw new ApiError(400, "Email and password are required");
        }

        const result = await loginWithEmail(email, password);
        return res.status(200).json(result);
    } catch (error) {
        return handleError(res, error);
    }
};

export const googleAuthController = async (req: Request, res: Response) => {
    const { idToken } = req.body;

    try {
        if (!idToken) {
            throw new ApiError(400, "Google idToken is required");
        }

        const result = await googleAuth(idToken);
        return res.status(200).json(result);
    } catch (error) {
        return handleError(res, error);
    }
};

export const phoneAuthController = async (req: Request, res: Response) => {
    const { idToken } = req.body;

    try {
        if (!idToken) {
            throw new ApiError(400, "Phone idToken is required");
        }

        const result = await phoneAuth(idToken);
        return res.status(200).json(result);
    } catch (error) {
        return handleError(res, error);
    }
};

export const refreshTokenController = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    try {
        const result = await refreshTokens(refreshToken);
        return res.status(200).json(result);
    } catch (error) {
        return handleError(res, error);
    }
};

export const updateLocationController = async (req: Request, res: Response) => {
    const { userId, latitude, longitude } = req.body;

    try {
        if (!userId || !latitude || !longitude) {
            throw new ApiError(400, "User ID and location are required");
        }

        const result = await updateLocation(userId, latitude, longitude);
        return res.status(200).json(result);
    } catch (error) {
        return handleError(res, error);
    }
};
