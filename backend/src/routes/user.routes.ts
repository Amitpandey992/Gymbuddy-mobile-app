import { Router } from "express";
import {
    fitnessGoalsController,
    profileSetupController,
    updateLocationController,
} from "../controllers/user.controller";

const router = Router();

router.post("/update-location", updateLocationController);
router.post("/profile-setup", profileSetupController);
router.post("/fitness-goals", fitnessGoalsController)

export default router;
