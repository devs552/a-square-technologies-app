import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Blog from "@/lib/models/Blog";

// UPDATE BLOG
import fs from "fs";
import path from "path";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await context.params;

  try {
    const formData = await req.formData();

    const title = formData.get("title") as string;
    const author = formData.get("author") as string;
    const category = formData.get("category") as string;
    const status = formData.get("status") as string;
    const readTime = formData.get("readTime") as string;
    const excerpt = formData.get("excerpt") as string;
    const slug = formData.get("slug") as string;

    const file = formData.get("image") as File | string | null;

    const existingBlog = await Blog.findById(id);

    let imagePath = existingBlog.image;

    // ✅ If new file uploaded
    if (file && typeof file !== "string") {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = `${Date.now()}-${file.name}`;
      const uploadPath = path.join(process.cwd(), "public/uploads", fileName);

      fs.writeFileSync(uploadPath, buffer);

      // ✅ delete old image
      if (existingBlog.image) {
        const oldPath = path.join(process.cwd(), "public", existingBlog.image);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      imagePath = `/uploads/${fileName}`;
    }

    const updated = await Blog.findByIdAndUpdate(
      id,
      {
        title,
        author,
        category,
        status,
        readTime,
        excerpt,
        slug,
        image: imagePath,
      },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Update failed" },
      { status: 500 }
    );
  }
}

// DELETE BLOG
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await context.params;

  try {
    const blog = await Blog.findById(id);

    // ✅ delete image file
    if (blog?.image) {
      const filePath = path.join(process.cwd(), "public", blog.image);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Blog.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Delete failed" },
      { status: 500 }
    );
  }
}