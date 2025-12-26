import type { GenericResponse } from "../shared/types";
import User from "../models/user.model";
import { ApiError } from "../utils/ApiError";

export const updateLocation = async (
    userId: string,
    latitude: number,
    longitude: number
): Promise<GenericResponse<any>> => {
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        {
            $set: {
                location: {
                    type: "Point",
                    coordinates: [longitude, latitude],
                },
            },
        },
        {
            new: true,
            runValidators: true,
            select: "-password",
        }
    ).lean();
    if (!updatedUser) {
        throw new ApiError(404, "User not found");
    }
    return {
        success: true,
        data: updatedUser,
        message: "Location updated successfully",
    };
};

export const profileSetup = async (
    userId: string,
    name: string,
    age: number,
    gender: string,
    bio: string,
    gymName: string,
    fitnessLevel: "Beginner" | "Intermediate" | "Advanced"
): Promise<GenericResponse<any>> => {
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        {
            $set: {
                name,
                age,
                gender,
                bio,
                gymName,
                fitnessLevel,
            },
        },
        {
            new: true,
            runValidators: true,
            select: "-password",
        }
    ).lean();
    if (!updatedUser) {
        throw new ApiError(404, "User not found");
    }
    return {
        success: true,
        data: updatedUser,
        message: "Profile setup successfully",
    };
};

export const fitnessGoals = async (
    userId: string,
    goals: string[]
): Promise<GenericResponse<any>> => {
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        { $set: { workoutGoals: goals } },
        {
            new: true,
            runValidators: true,
            select: "-password",
        }
    ).lean();
    if (!updatedUser) {
        throw new ApiError(404, "User not found");
    }

    return {
        success: true,
        data: updatedUser,
        message: "Fitness goals updated successfully",
    };
};
