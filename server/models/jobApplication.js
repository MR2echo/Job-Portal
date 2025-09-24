import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  jobId:    { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  companyId:{ type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
  status:   { type: String, default: "Applied" }, // Applied / Accepted / Rejected
}, { timestamps: true });

export default mongoose.model("JobApplication", jobApplicationSchema);
