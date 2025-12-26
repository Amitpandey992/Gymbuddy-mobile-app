import { Router } from "express";
import {
    registerController,
    verifyEmailController,
    resendVerificationController,
    loginController,
    refreshTokenController,
    googleAuthController,
    phoneAuthController,
    updateLocationController,
} from "../controllers/auth.controller";

const router = Router();

// Registration & Verification
router.post("/register", registerController);
router.get("/verifyEmail", verifyEmailController);
router.post("/resend-verification", resendVerificationController);

// Login
router.post("/login", loginController);
router.post("/google-auth", googleAuthController);
router.post("/phone-auth", phoneAuthController);

// update user location
router.post("/update-location", updateLocationController);

// Token Refresh
router.post("/refresh-token", refreshTokenController);

export default router;
