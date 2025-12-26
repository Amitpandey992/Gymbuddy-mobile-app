import { api } from "@/shared/axiosInstance";
import { GenericResponse, LoginResponse, User } from "@/shared/types";

export const loginWithEmailApi = async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    return res.data;
};

export const registerWithEmailApi = async (
    email: string,
    password: string,
    confirmPassword: string
): Promise<GenericResponse<User>> => {
    const res = await api.post("/auth/register", {
        email,
        password,
        confirmPassword,
    });
    return res.data;
};

export const verifyEmailApi = async (
    token: string
): Promise<GenericResponse<User>> => {
    const res = await api.get(`/auth/verifyEmail?token=${token}`);

    return res.data;
};

export const googleAuthApi = async (
    idToken: string
): Promise<GenericResponse<LoginResponse>> => {
    const res = await api.post("/auth/google-auth", { idToken });
    return res.data;
};

export const phoneAuthApi = async (
    idToken: string
): Promise<GenericResponse<LoginResponse>> => {
    const res = await api.post("/auth/phone-auth", { idToken });
    return res.data;
};
