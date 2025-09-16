import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Middleware: Clerk webhook handler

// Clerck Webhook handler
router.post("/clerk-webhook", async (req, res) => {
  try {
    const { type, data } = req.body;

    if (type === "user.created") {
      await User.create({
        _id: data.id,
        firstName: data.first_name,
        lastName: data.last_name,
        email: data.email_addresses[0].email_address,
        image: data.profile_image_url,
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
});

export default router;
