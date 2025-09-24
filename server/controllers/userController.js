import { v2 as cloudinary } from "cloudinary";
import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";
import User from "../models/User.js";

// Get user Data
export const getUserData = async (req, res) => {
  const userId = req.auth().userId;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.json({ success: false, message: "User Not Found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    console.error("❌ Error fetching user data:", error);
    res.json({ success: false, message: error.message });
  }
};

// Apply For a Job
export const applyJob = async (req, res) => {
  
  try {

    const userId = req.auth().userId;
    const user = await User.findById(userId); // fetch user from DB

    if (!user) {
       return res.json({
         success: false,
          message: "User Not Found",
       })
    }

    const { jobId } = req.body;

    if (!jobId) {
       return res.json({
        success: false,
        message: "Job ID is required to apply",
       })
    }

    // check job exists
    const job = await Job.findById(jobId);
    if (!job) {
       return res.json({ success: false, message: "Job not found" });
    }

    // check if user already applied
    const alreadyApplied = await JobApplication.findOne({
       userId: req.auth().userId,
       jobId: jobId,
    })

    if (alreadyApplied) {
      return res.json({
        success: false,
        message: "You have already applied for this job",
      })
    }

    // Create a new application
    const newApplication = await JobApplication.create({
      userId: req.auth().userId,
  resume: user.resume, // السيرة الذاتية
  jobId,
  companyId: job.companyId,
  status: "Applied",
    });

    res.json({ success: true, message: "Application submitted successfully", application: newApplication });

  } catch (error) {
    console.error("❌ Error applying for job:", error);
    res.json({ success: false, message: error.message });
  }

};

// Get user applied applications
export const getUserJobApplications = async (req, res) => {
  try {
    const userId = req.auth().userId;

    const applications = await JobApplication.find({ userId })
      .populate("companyId", "name email image")
      .populate("jobId", "title description location category level salary")
      .exec();

    if (!applications || applications.length === 0) {
      return res.json({
        success: false,
        message: "No job application found for this user",
      });
    }

    return res.json({ success: true, applications });
  } catch (error) {
    console.error("❌ Error fetching applications:", error);
    res.json({ success: false, message: error.message });
  }
};

// Update user profile (resume)
export const updateUserResume = async (req, res) => {
  try {
    const userId = req.auth().userId;
    const resumeFile = req.file; // multer stores file in req.file

    const userData = await User.findById(userId);
    if (!userData) {
      return res.json({ success: false, message: "User not found" });
    }

    if (resumeFile) {
      const resumeUpload = await cloudinary.uploader.upload(resumeFile.path);
      userData.resume = resumeUpload.secure_url;
    }

    await userData.save();
    return res.json({ success: true, message: "Resume Updated" });
  } catch (error) {
    console.error("❌ Error updating resume:", error);
    res.json({ success: false, message: error.message });
  }
};
