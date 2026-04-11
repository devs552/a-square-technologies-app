import mongoose from "mongoose"

const JobApplicationSchema = new mongoose.Schema(
  {
    jobId:       { type: mongoose.Schema.Types.ObjectId, ref: "JobPosition", required: true },
    jobTitle:    { type: String, required: true },
    name:        { type: String, required: true },
    email:       { type: String, required: true },
    phone:       { type: String, required: true },
    location:    { type: String },
    experience:  { type: String, required: true },
    linkedin:    { type: String },
    portfolio:   { type: String },
    coverLetter: { type: String },
    resume:      { type: String, required: true }, // file path
    status: {
      type: String,
      enum: ["new", "reviewing", "shortlisted", "rejected"],
      default: "new",
    },
  },
  { timestamps: true }
)

export default mongoose.models.JobApplication || mongoose.model("JobApplication", JobApplicationSchema)