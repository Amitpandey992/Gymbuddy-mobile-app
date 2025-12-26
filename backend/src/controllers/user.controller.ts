import type { Request, Response } from "express";
import { ApiError } from "../utils/ApiError";
import {
    fitnessGoals,
    profileSetup,
    updateLocation,
} from "../services/user.service";
import { handleError } from "../utils/handleError";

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

export const profileSetupController = async (req: Request, res: Response) => {
    const { userId, name, age, gender, bio, gymName, fitnessLevel } = req.body;

    try {
        if (
            !userId ||
            !name ||
            !age ||
            !gender ||
            !bio ||
            !gymName ||
            !fitnessLevel
        ) {
            throw new ApiError(
                400,
                "User ID, name, age, gender, bio, gym name, and fitness level are required"
            );
        }

        const result = await profileSetup(
            userId,
            name,
            age,
            gender,
            bio,
            gymName,
            fitnessLevel
        );
        return res.status(200).json({
            success: true,
            message: "Profile setup successfully",
            data: result,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

export const fitnessGoalsController = async (req: Request, res: Response) => {
    const { userId, goals } = req.body;

    try {
        if (!userId || !goals) {
            throw new ApiError(400, "User ID and goals are required");
        }

        const result = await fitnessGoals(userId, goals);
        return res.status(200).json({
            success: true,
            message: "Fitness goals updated successfully",
            data: result,
        });
    } catch (error) {
        return handleError(res, error);
    }
};
