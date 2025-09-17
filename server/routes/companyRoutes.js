import express from "express";
import {
  changeJobApplicationStatus,
  changeJobVisibility,
  companyLogin,
  getCompanyData,
  getCompanyJobsApplication,
  getCompanyPostedJobs,
  postNewJob,
  registerNewCompany,
} from "../controllers/companyController.js";
import upload from "../config/multer.js";

const router = express.Router();

// Register a company
router.post("/register", upload.single("image"), registerNewCompany);

// Company login
router.post("/login", companyLogin);

// Get company data
router.get("/company", getCompanyData);

// Post a new job
router.post("/post-job", postNewJob);

// Get Applications Data of Company
router.get("/applications", getCompanyJobsApplication);

// Get Company Job List
router.get("/list-jobs", getCompanyPostedJobs);

// Change Job Application Status
router.post("/change-application-status", changeJobApplicationStatus);

// Change Job Visibility
router.post("/change-job-visibility", changeJobVisibility);

export default router;
