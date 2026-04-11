import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Portfolio from "@/lib/models/Portfolio";
import fs from "fs";
import path from "path";

// UPDATE WITH IMAGE SUPPORT
export async function PUT(req: Request, context: any) {
  await connectDB();

  const { id } = await context.params;

  try {
    const formData = await req.formData();

    const file = formData.get("image") as File | null;

    // 👉 Find existing project
    const existing = await Portfolio.findById(id);
    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Not found" },
        { status: 404 }
      );
    }

    let imagePath = existing.image; // default old image

    // 👉 If new image uploaded
    if (file && file.size > 0) {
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

      // ✅ DELETE OLD IMAGE (optional but recommended)
      if (existing.image) {
        const oldPath = path.join(process.cwd(), "public", existing.image);

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
    }

    // 👉 Update document
    const updated = await Portfolio.findByIdAndUpdate(
      id,
      {
        title: formData.get("title"),
        client: formData.get("client"),
        category: formData.get("category"),
        description: formData.get("description"),
        technologies: formData.get("technologies")?.toString().split(","),
        date: formData.get("date"),
        link: formData.get("link"),
        image: imagePath, // ✅ updated or old
      },
      { new: true }
    );

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
// DELETE
export async function DELETE(req: Request, context: any) {
  await connectDB();

  const { id } = await context.params; // ✅ FIX

  try {
    const deleted = await Portfolio.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}