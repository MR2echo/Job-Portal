import express from "express";
import {
  getUserData,
  applyForJob,
  getUserApplicationdJobs,
  updateUserProfile,
} from "../controllers/userController.js";
import upload from "../config/multer.js";

const router = express.Router();

// Get user data
router.get("/user", getUserData);

// Apply for a job
router.post("/apply-job", applyForJob);

// Get user's applied jobs
router.get("/application", getUserApplicationdJobs);

// Update user profile (resume)
router.put("/update-profile", upload.single("resume"), updateUserProfile);

export default router;
