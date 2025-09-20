import Job from "../models/Job.js";
import JobApplication from "../models/jobApplication.js";
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";

// Get user data
export const getUserData = async (req, res) => {
  const userId = req.auth.user.id;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
      message: "User data fetched successfully",
    });
    console.log(user);
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Apply for a job
export const applyForJob = async (req, res) => {
  const { jobId } = req.body;
  const userId = req.auth.user.id;

  try {
    const isAlreadyApplied = await JobApplication.find({
      userId,
      jobId,
    });

    if (isAlreadyApplied.length > 0) {
      return res.json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    const jobData = await Job.findById(jobId);
    if (!jobData) {
      return res.json({ success: false, message: "Job not found" });
    }

    await JobApplication.create({
      companyId: jobData.companyId,
      jobId,
      userId,
      data: Date.now(),
    });

    res.json({ success: true, message: "Job application successful" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get user's applied jobs ApplicationdJobs
export const getUserApplicationdJobs = async (req, res) => {
  try {
    const userId = req.auth.user.id;

    const application = await JobApplication.find({ userId })
      .populate("companyId", "name email image")
      .populate("jobId", "title description location category level salary")
      .exec();

    if (!application) {
      return res.json({
        success: false,
        message: "No application found for this user.",
      });
    }

    res.json({ success: true, application, message: "Application fetched" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Update user profile (resume)
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.auth.user.id;
    const resumeFile = req.resumeFile;
    const userData = await User.findById(userId);

    if (!userData) {
      const resumeFile = await cloudinary.uploader.upload(resumeFile.path);
      userData.resume = resumeFile.secure_url;
    }

    await userData.save();
    res.json({ success: true, userData, message: "Profile updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
