import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Gallery from "@/lib/models/Gallery";
import fs from "fs";
import path from "path";

// GET ALL
export async function GET() {
  await connectDB();

  const data = await Gallery.find().sort({ createdAt: -1 });

  return NextResponse.json({ success: true, data });
}

// CREATE
export async function POST(req: Request) {
  await connectDB();

  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    let imagePath = "";

    if (file) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = Date.now() + "-" + file.name;

      const uploadDir = path.join(process.cwd(), "public/uploads");

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, fileName);
      fs.writeFileSync(filePath, buffer);

      imagePath = `/uploads/${fileName}`;
    }

    const newItem = await Gallery.create({
      title: formData.get("title"),
      category: formData.get("category"),
      image: imagePath,
    });

    return NextResponse.json({ success: true, data: newItem });
  } catch (err) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}