import mongoose from "mongoose";

// Function to connect to MongoDB database
const connectDB = async () => {
  // Event listeners for mongoose connection
  mongoose.connection.on("connected", () => {
    console.log("✅ MongoDB connected successfully");
  });

  mongoose.connection.on("error", (err) => {
    console.error(`❌ MongoDB connection error: ${err}`);
  });

  mongoose.connection.on("disconnected", () => {
    console.log("⚠️ MongoDB disconnected");
  });

  try {
    await mongoose.connect(`${process.env.MONGODB_URL}/job-portal`);
    console.log("📌 Connected to DB: job-portal");
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    process.exit(1); // Exit app if BD connection fails at startup
  }
};

export default connectDB;
