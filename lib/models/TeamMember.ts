import mongoose from "mongoose";

const TeamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    designation: { type: String, required: true },
    bio: { type: String, required: true },
    email: { type: String, required: true },
    linkedin: { type: String },
    twitter: { type: String },
    expertise: { type: String, required: true },
    image: { type: String, required: true }, // file path
  },
  { timestamps: true }
);

export default mongoose.models.TeamMember ||
  mongoose.model("TeamMember", TeamMemberSchema);