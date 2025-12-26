import { api } from "@/shared/axiosInstance";
import { GenericResponse, User } from "@/shared/types";

export const updateLocationApi = async (
    userId: string,
    latitude: number,
    longitude: number
): Promise<GenericResponse<User>> => {
    const res = await api.post("/user/update-location", {
        userId,
        latitude,
        longitude,
    });
    return res.data;
};

export const profileSetupApi = async (
    userId: string,
    name: string,
    age: number,
    gender: string,
    bio: string,
    gymName: string,
    fitnessLevel: "Beginner" | "Intermediate" | "Advanced"
): Promise<GenericResponse<User>> => {
    const res = await api.post("/user/profile-setup", {
        userId,
        name,
        age,
        gender,
        bio,
        gymName,
        fitnessLevel,
    });
    return res.data;
};

export const fitnessGoalsApi = async (
    userId: string,
    goals: string[]
): Promise<GenericResponse<User>> => {
    const res = await api.post("/user/fitness-goals", {
        userId,
        goals,
    });
    return res.data;
};
