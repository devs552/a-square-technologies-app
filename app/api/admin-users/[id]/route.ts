import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import AdminUser from "@/lib/models/AdminUser";
import bcrypt from "bcryptjs";
// UPDATE USER
export async function PUT(req: any, context: any) {
  await connectDB();

  try {
    const { id } = await context.params; // ✅ FIX

    const body = await req.json();
  const hashedPassword = await bcrypt.hash(body.password, 10);
    const updatedUser = await AdminUser.findByIdAndUpdate(
      id,
      { ...body, password: hashedPassword },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedUser,
    });

  } catch (error) {
    console.error("PUT ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}


// DELETE USER
export async function DELETE(req: any, context: any) {
  await connectDB();

  try {
    const { id } = await context.params; // ✅ FIX

    const deletedUser = await AdminUser.findByIdAndDelete(id);

    if (!deletedUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User deleted successfully",
    });

  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}