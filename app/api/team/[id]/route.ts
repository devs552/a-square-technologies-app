import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import TeamMember from "@/lib/models/TeamMember";
import fs from "fs";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  await connectDB();

  try {
    const { id } = await context.params;
    const formData = await req.formData();

    const updateData: any = {
      name: formData.get("name"),
      designation: formData.get("designation"),
      bio: formData.get("bio"),
      email: formData.get("email"),
      linkedin: formData.get("linkedin"),
      twitter: formData.get("twitter"),
      expertise: formData.get("expertise"),
    };

    const file = formData.get("image");

    if (file && typeof file !== "string" && file.size > 0) {
      // New image file was uploaded — save it and update the path
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileName = Date.now() + "-" + file.name;
      const filePath = `./public/uploads/${fileName}`;

      fs.writeFileSync(filePath, buffer);
      updateData.image = `/uploads/${fileName}`;
    } else if (typeof file === "string" && file.trim() !== "") {
      // No new file — existing image URL string was passed through, keep it
      updateData.image = file;
    }
    // else: no valid image value at all — don't touch the field

    const updated = await TeamMember.findByIdAndUpdate(id, updateData, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Team member not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error("PUT /api/team/[id] error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await context.params;
    const deleted = await TeamMember.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Team member not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE /api/team/[id] error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Server error" },
      { status: 500 }
    );
  }
}