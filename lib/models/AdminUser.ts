import mongoose from "mongoose";

const AdminUserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "editor", "viewer"],
      default: "viewer",
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    joinedDate: {
      type: Date,
      default: Date.now,
    },

    // OPTIONAL (only if you want custom name)
    createdOn: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true } // 🔥 auto adds createdAt & updatedAt
);

export default mongoose.models.AdminUser ||
  mongoose.model("AdminUser", AdminUserSchema);