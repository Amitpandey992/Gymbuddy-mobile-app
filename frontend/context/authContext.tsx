import React, {
    createContext,
    useContext,
    useState,
    ReactNode,
    useEffect,
} from "react";
import {
    loginWithEmailApi,
    registerWithEmailApi,
    googleAuthApi,
    phoneAuthApi,
    verifyEmailApi,
} from "../services/auth.service";
import {
    clearToken,
    getSavedToken,
    saveRefreshToken,
    saveToken,
} from "@/utils/storage";
import { showSuccessToast, showErrorToast, showInfoToast } from "@/utils/toast";
import { GenericResponse, LoginResponse, User } from "@/shared/types";
import {
    fitnessGoalsApi,
    profileSetupApi,
    updateLocationApi,
} from "@/services/user.service";

interface AuthContextType {
    user: User | null;
    accessToken: string | null;
    loading: boolean;
    loginWithEmail: (
        email: string,
        password: string
    ) => Promise<GenericResponse<LoginResponse>>;
    registerWithEmail: (
        name: string,
        email: string,
        password: string
    ) => Promise<void>;
    // VerifyEmail: (token: string) => Promise<void>;
    loginWithGoogle: (
        idToken: string
    ) => Promise<GenericResponse<LoginResponse>>;
    loginWithPhone: (
        idToken: string
    ) => Promise<GenericResponse<LoginResponse>>;
    logout: () => void;
    updateLocation: (
        userId: string,
        latitude: number,
        longitude: number
    ) => Promise<void>;
    profileSetup: (
        userId: string,
        name: string,
        age: number,
        gender: string,
        bio: string,
        gymName: string,
        fitnessLevel: "Beginner" | "Intermediate" | "Advanced"
    ) => Promise<GenericResponse<User>>;
    fitnessGoal: (
        userId: string,
        goals: string[]
    ) => Promise<GenericResponse<User>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const restoreSession = async () => {
        const savedToken = await getSavedToken();
        if (savedToken) {
            setAccessToken(savedToken);
        }
        setLoading(false);
    };

    useEffect(() => {
        restoreSession();
    }, []);

    const handleAuthSuccess = async (data: any) => {
        setUser(data.user);
        setAccessToken(data.accessToken);
        await saveToken(data.accessToken);
        await saveRefreshToken(data.refreshToken);
    };

    const loginWithEmail = async (email: string, password: string) => {
        setLoading(true);
        try {
            const data = await loginWithEmailApi(email, password);
            handleAuthSuccess(data.data);
            return data;
        } catch (err: any) {
            console.log(
                "Email login error:",
                err.response?.data || err.message
            );
            showErrorToast(
                "Login Failed",
                err.response?.data?.message || "Invalid email or password"
            );
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const registerWithEmail = async (
        email: string,
        password: string,
        confirmPassword: string
    ) => {
        setLoading(true);
        try {
            await registerWithEmailApi(email, password, confirmPassword);
            showSuccessToast(
                "Check Your Email",
                "We've sent a verification link to your email. Please check your inbox and click the link to verify your account."
            );
        } catch (err: any) {
            console.log(
                "Email register error:",
                err.response?.data || err.message
            );
            showErrorToast(
                "Registration Failed",
                err.response?.data?.message || "Unable to create account"
            );
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // const VerifyEmail = async (token: string) => {
    //     setLoading(true);
    //     try {
    //         const data = await verifyEmailApi(token);
    //         console.log("verify email response from auth", data)

    //         handleAuthSuccess(data.data);
    //         showSuccessToast(
    //             "Email Verified",
    //             "Welcome to GymBuddy, Let’s continue your setup."
    //         );
    //     } catch (error) {
    //         console.log("Error during email verification", error);
    //         showErrorToast("Verification Failed, Please Try Again");
    //         throw error;
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const loginWithGoogle = async (idToken: string) => {
        setLoading(true);
        try {
            const data = await googleAuthApi(idToken);
            console.log(data);
            handleAuthSuccess(data.data);
            showSuccessToast("Google Login Successful", "Welcome to gymbuddy!");
            return data;
        } catch (err: any) {
            console.log(
                "Google login error:",
                err.response?.data || err.message
            );
            showErrorToast(
                "Google Login Failed",
                err.response?.data?.message || "Unable to sign in with Google"
            );
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const loginWithPhone = async (idToken: string) => {
        setLoading(true);
        try {
            const data = await phoneAuthApi(idToken);
            console.log("login phone auth from auth", data);
            handleAuthSuccess(data.data);
            showSuccessToast("Phone Login Successful", "Welcome to gymbuddy!");
            return data;
        } catch (err: any) {
            console.log(
                "Phone login error:",
                err.response?.data || err.message
            );
            showErrorToast(
                "Phone Login Failed",
                err.response?.data?.message || "Unable to sign in with Phone"
            );
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setUser(null);
        setAccessToken(null);
        await clearToken();
        showInfoToast("Logged Out", "See you next time!");
    };

    const updateLocation = async (
        userId: string,
        latitude: number,
        longitude: number
    ) => {
        setLoading(true);
        try {
            const data = await updateLocationApi(userId, latitude, longitude);
            console.log(data);
            showSuccessToast(
                "Location Updated",
                "Your location has been saved"
            );
        } catch (err: any) {
            console.log(
                "Location update error:",
                err.response?.data || err.message
            );
            showErrorToast(
                "Location Update Failed",
                err.response?.data?.message || "Unable to update location"
            );
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const profileSetup = async (
        userId: string,
        name: string,
        age: number,
        gender: string,
        bio: string,
        gymName: string,
        fitnessLevel: "Beginner" | "Intermediate" | "Advanced"
    ) => {
        setLoading(true);
        try {
            const data = await profileSetupApi(
                userId,
                name,
                age,
                gender,
                bio,
                gymName,
                fitnessLevel
            );
            return data;
        } catch (err: any) {
            console.log(
                "Profile setup error:",
                err.response?.data || err.message
            );
            showErrorToast(
                "Profile Setup Failed",
                err.response?.data?.message || "Unable to setup profile"
            );
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const fitnessGoal = async (userId: string, goals: string[]) => {
        setLoading(true);
        try {
            const data = await fitnessGoalsApi(userId, goals);
            return data;
        } catch (err: any) {
            console.log(
                "Fitness goal error:",
                err.response?.data || err.message
            );
            showErrorToast(
                "Fitness Goal Failed",
                err.response?.data?.message || "Unable to set fitness goal"
            );
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                accessToken,
                loading,
                loginWithEmail,
                registerWithEmail,
                // VerifyEmail,
                loginWithGoogle,
                loginWithPhone,
                logout,
                updateLocation,
                profileSetup,
                fitnessGoal,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
};
