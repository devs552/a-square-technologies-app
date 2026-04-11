import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import AdminUser from "@/lib/models/AdminUser";
import bcrypt from "bcryptjs";
// CREATE USER
export async function POST(req:any) {
  await connectDB();

  try {
    const body = await req.json();

    const { name, email, role, status, password } = body;
    const hashedPassword = await bcrypt.hash(password, 10);
    // Basic validation
    if (!name || !email || !password    ) {
      return NextResponse.json(
        { success: false, message: "Name, Email, and Password are required" },
        { status: 400 }
      );
    }

    // Check if already exists
    const existingUser = await AdminUser.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 400 }
      );
    }

    const user = await AdminUser.create({
      name,
      email,
      role,
      status,
        password: hashedPassword,
    });

    return NextResponse.json({
      success: true,
      data: user,
    });

  } catch (error) {
    console.error("POST ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}


// GET ALL USERS
export async function GET() {
  await connectDB();

  try {
    const users = await AdminUser.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      count: users.length,
      data: users,
    });

  } catch (error) {
    console.error("GET ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}