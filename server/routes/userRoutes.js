import express from "express";
import upload from "../config/multer.js";
import {
  applyJob,
  getUserData,
  getUserJobApplications,
  updateUserResume,
} from "../controllers/userController.js";
import { protectUser } from "../middlewares/authMidleware.js";

const router = express.Router();


// Get logged-in user data
router.get("/me", protectUser, getUserData);

// Apply for a job
router.post("/apply", protectUser, applyJob);

// Get all jobs the user applied to
router.get("/applications", getUserJobApplications);

// Update resume
router.post("/update-resume", upload.single("resume"), updateUserResume);

export default router;
