import { Webhook } from "svix";
import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Middleware: Clerk webhook handler

// API Controller Function to Manage Clerk with database

export const clerkWebhooks = async (req, res) => {
  try {
    // Create a Svix instance with Clerk webhook secret.
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // Verify Headers
    await whook.verify(JSON.stringify(req.body), {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    // Getting Data from the request body
    const { type, data } = req.body;

    if (type === "user.created") {
      await User.create({
        _id: data.id,
        firstName: data.first_name,
        lastName: data.last_name,
        email: data.email_addresses[0].email_address,
        image: data.profile_image_url,
        resume: "",
      });
      console.log(`✅ User created: ${data.id}`);
      res.status(201).json({ message: "User created successfully" });
    }

    if (type === "user.updated") {
      await User.findByIdAndUpdate(
        data.id,
        {
          firstName: data.first_name,
          lastName: data.last_name,
          email: data.email_addresses[0]?.email_address,
          image: data.profile_image_url,
        },
        { new: true }
      );
      console.log(`🔄User updated: ${data.id}`);
      res.status(200).json({ message: "User updated successfully" });
    }

    if (type === "user.deleted") {
      await User.findByIdAndDelete(data.id);
      console.log(`❌ User deleted: ${data.id}`);
      res.status(200).json({ message: "User deleted successfully" });
    }
  } catch (error) {
    console.error("Error processing Clerk webhook:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default router;
