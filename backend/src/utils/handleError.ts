import { ApiError } from "./ApiError";
import type { Response } from "express";

export const handleError = (res: Response, error: any) => {
    if (error instanceof ApiError) {
        return res
            .status(error.statusCode)
            .json({ message: error.message, details: error.details || null });
    }

    console.error("Unexpected error:", error);
    return res.status(500).json({ message: "Internal server error" });
};
