import Company from "../models/Company.js";
import bcrypt, { compareSync } from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import generateToken from "../utils/generateToken.js";

// Register a new company
export const registerNewCompany = async (req, res) => {
  const { name, email, password } = req.body;

  const imageFile = req.file;

  if (!name || !email || !password || !imageFile) {
    return res.json({ success: false, message: "All fields are required" });
  }

  try {
    //   Check if company already exists by email
    const existingCompany = await Company.findOne({ email });

    if (existingCompany) {
      return res.json({ success: false, message: "Company already exists" });
    }

    // Create new company
    const hashedPassword = await bcrypt.hash(password, 10);

    const imageUpload = await cloudinary.uploader.upload(imageFile.path);

    const company = await Company.create({
      name,
      email,
      password: hashedPassword,
      image: imageUpload.secure_url,
    });

    res.json({
      success: true,
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        image: company.image,
      },

      token: generateToken(company._id),
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Error registering company",
      error: error.message,
    });
  }
};

// Company login
export const companyLogin = async (req, res) => {};

// Get company data
export const getCompanyData = async (req, res) => {};

// Post a new job
export const postNewJob = async (req, res) => {};

// Get Company Job Application
export const getCompanyJobsApplication = async (req, res) => {};

// Get Company Posted Jobs
export const getCompanyPostedJobs = async (req, res) => {};

// Change Job Application Status
export const changeJobApplicationStatus = async (req, res) => {};

// Change Job Visibility
export const changeJobVisibility = async (req, res) => {};
