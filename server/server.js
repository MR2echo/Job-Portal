import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import clerkWebhooks from "./controllers/webhooks.js";

// Initialize express app
const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : [];

// Connect to database
await connectDB();

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

// Raw body middleware for webhooks
app.use('/webhooks', express.raw({ type: 'application/json' }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Sample route
app.get("/", (req, res) => {
  res.json({ message: "API is working!" });
});

// Start server only if this file is run directly
app.listen(PORT, HOST, () => {
  console.log(`Server is running at http://${HOST}:${PORT}`);
});

app.post("/webhooks", clerkWebhooks);
