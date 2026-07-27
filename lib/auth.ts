// lib/auth.ts

import { NextRequest } from "next/server";
import connectDB from "@/lib/connectDB";
import AdminUser from "@/lib/models/AdminUser";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

export async function getUserFromRequest(
  req: NextRequest
): Promise<AuthUser | null> {
  try {
    // Admin ID coming from frontend localStorage
    const adminId = req.headers.get("x-admin-id");

    if (!adminId) {
      console.log("No admin id found");
      return null;
    }

    await connectDB();

    const admin = await AdminUser.findById(adminId).lean();

    if (!admin) {
      console.log("Admin not found");
      return null;
    }

    if (admin.status !== "active") {
      console.log("Admin inactive");
      return null;
    }

    return {
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      role: admin.role,
    };

  } catch (error) {
    console.error("Auth Error:", error);
    return null;
  }
}