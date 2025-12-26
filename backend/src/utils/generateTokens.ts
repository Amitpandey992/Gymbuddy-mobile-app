import jwt from "jsonwebtoken";
import type { JwtPayload } from "../shared/interface";

const ACCESS_TOKEN_EXPIRES_IN = "15m";
const REFRESH_TOKEN_EXPIRES_IN = "7d";

export const generateAccessToken = (userId: string) => {
    const accessSecret = process.env["JWT_ACCESS_SECRET"];
    if (!accessSecret) {
        throw new Error("JWT_ACCESS_SECRET is not defined");
    }

    return jwt.sign({ userId } as JwtPayload, accessSecret, {
        expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    });
};

export const generateRefreshToken = (userId: string) => {
    const refreshSecret = process.env["JWT_REFRESH_SECRET"];
    if (!refreshSecret) {
        throw new Error("JWT_REFRESH_SECRET is not defined");
    }

    return jwt.sign({ userId } as JwtPayload, refreshSecret, {
        expiresIn: REFRESH_TOKEN_EXPIRES_IN,
    });
};

export const verifyAccessToken = (token: string): JwtPayload => {
    const accessSecret = process.env["JWT_ACCESS_SECRET"];
    if (!accessSecret) {
        throw new Error("JWT_ACCESS_SECRET is not defined");
    }

    return jwt.verify(token, accessSecret) as JwtPayload;
};

export const verifyRefreshToken = (token: string): JwtPayload => {
    const refreshSecret = process.env["JWT_REFRESH_SECRET"];
    if (!refreshSecret) {
        throw new Error("JWT_REFRESH_SECRET is not defined");
    }

    return jwt.verify(token, refreshSecret) as JwtPayload;
};
