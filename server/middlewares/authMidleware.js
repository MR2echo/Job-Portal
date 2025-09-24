import { requireAuth } from "@clerk/express";
import jwt from "jsonwebtoken";
import Company from "../models/Company.js";


// Protect company routes with JWT
export const protectCompany = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded?.id) {
      return res.json({
        success: false,
        message: "Token verification failed",
      });
    }

    req.company = await Company.findById(decoded.id).select("-password");

    if (!req.company) {
      return res.json({
        success: false,
        message: "Not authorized and Company not found",
      });
    }

    next();
  } catch (error) {
    console.log("Token verification error:", error);
    return res.json({
      success: false,
      message: "Token verification failed",
      error: error.message,
    });
  }
};


// Protect user routes using Clerk's requireAuth middleware
export const protectUser = requireAuth();
