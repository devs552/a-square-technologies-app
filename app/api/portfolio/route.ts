import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Portfolio from "@/lib/models/Portfolio";

// GET ALL
export async function GET() {
  await connectDB();

  const data = await Portfolio.find().sort({ createdAt: -1 });

  return NextResponse.json({
    success: true,
    data,
  });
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

      const fs = require("fs");
      const path = require("path");

      const uploadDir = path.join(process.cwd(), "public/uploads");

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, fileName);

      fs.writeFileSync(filePath, buffer);

      imagePath = `/uploads/${fileName}`;
    }

    const newPortfolio = await Portfolio.create({
      title: formData.get("title"),
      client: formData.get("client"),
      category: formData.get("category"),
      description: formData.get("description"),
      technologies: formData.get("technologies")?.toString().split(","),
      date: formData.get("date"),
      link: formData.get("link"),
      image: imagePath,
    });

    return NextResponse.json({ success: true, data: newPortfolio });
  } catch (err) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}