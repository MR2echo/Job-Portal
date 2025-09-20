import Job from "../models/Job.js";

// Get all jobs
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ visible: true }).populate({
      path: "companyId",
      select: "-password",
    });

    res.json({ success: true, jobs, message: "Jobs fetched successfully" });
    console.log(jobs);
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get a specific job by ID
export const getJobById = async (req, res) => {
  try {
    const id = req.params.id;

    const job = await Job.findByiId(id).populate({
      path: "companyId",
      select: "-password",
    });

    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    res.json({ success: true, job, message: "Job fetched successfully" });
    console.log(job);
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
