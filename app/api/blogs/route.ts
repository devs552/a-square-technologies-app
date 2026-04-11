import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Blog from "@/lib/models/Blog";
import fs from "fs";
import path from "path";

export async function GET() {
  await connectDB();

  const blogs = await Blog.find().sort({ createdAt: -1 });

  return NextResponse.json({
    success: true,
    data: blogs,
  });
}




export async function POST(req: Request) {
  await connectDB();

  try {
    const formData = await req.formData();

    const title = formData.get("title") as string;
    const author = formData.get("author") as string;
    const category = formData.get("category") as string;
    const status = formData.get("status") as string;
    const readTime = formData.get("readTime") as string;
    const excerpt = formData.get("excerpt") as string;
    const slug =
      (formData.get("slug") as string) ||
      title.toLowerCase().replace(/\s+/g, "-");

    const file = formData.get("image") as File | null;

    let imagePath = "";

    // ✅ Handle image upload
    if (file && file.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = `${Date.now()}-${file.name}`;
      const uploadPath = path.join(process.cwd(), "public/uploads", fileName);

      fs.writeFileSync(uploadPath, buffer);

      imagePath = `/uploads/${fileName}`;
    }

    const blog = await Blog.create({
      title,
      author,
      category,
      status,
      readTime,
      excerpt,
      slug,
      image: imagePath,
      date: new Date().toDateString(),
    });

    return NextResponse.json({
      success: true,
      data: blog,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Error creating blog" },
      { status: 500 }
    );
  }
}