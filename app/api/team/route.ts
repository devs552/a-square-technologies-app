import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import TeamMember from "@/lib/models/TeamMember";
import { upload } from "@/lib/upload";

// GET ALL
export async function GET() {
  await connectDB();

  const members = await TeamMember.find().sort({ createdAt: -1 });

  return NextResponse.json({ success: true, data: members });
}
export async function POST(req: any) {
  await connectDB();

  try {
    const formData = await req.formData();

    const file = formData.get("image");
    const name = formData.get("name");
    const designation = formData.get("designation");
    const bio = formData.get("bio");
    const email = formData.get("email");
    const linkedin = formData.get("linkedin");
    const twitter = formData.get("twitter");
    const expertise = formData.get("expertise");

    // Save file manually
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileName = Date.now() + "-" + file.name;
    const filePath = `./public/uploads/${fileName}`;

    const fs = require("fs");
    fs.writeFileSync(filePath, buffer);

    const member = await TeamMember.create({
      name,
      designation,
      bio,
      email,
      linkedin,
      twitter,
      expertise,
      image: `/uploads/${fileName}`,
    });

    return NextResponse.json({ success: true, data: member });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}