import mongoose from "mongoose"

const JobPositionSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true },
    department:  { type: String, required: true },
    location:    { type: String, required: true },
    type:        { type: String, required: true },
    experience:  { type: String, required: true },
    salary:      { type: String, required: true },
    description: { type: String, required: true },
    isActive:    { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.models.JobPosition || mongoose.model("JobPosition", JobPositionSchema)