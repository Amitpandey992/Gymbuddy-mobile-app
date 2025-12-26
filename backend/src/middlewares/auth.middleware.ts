import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/generateTokens";
import { ApiError } from "../utils/ApiError";
import User from "../models/user.model";

export interface AuthRequest extends Request {
    userId?: string;
    user?: any;
}

export const authMiddleware = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith("Bearer ")) {
            throw new ApiError(401, "Authorization token missing");
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            throw new ApiError(401, "Authorization token missing");
        }

        const payload = verifyAccessToken(token as string);

        const user = await User.findById(payload.userId);
        if (!user) {
            throw new ApiError(401, "User not found");
        }

        req.userId = user._id.toString();
        req.user = user;

        next();
    } catch (error) {
        if (error instanceof ApiError) {
            return res
                .status(error.statusCode)
                .json({ message: error.message });
        }

        console.error("Auth middleware error:", error);
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
