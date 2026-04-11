import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Gallery from "@/lib/models/Gallery";
import fs from "fs";
import path from "path";

// UPDATE
export async function PUT(req: Request, context: any) {
  await connectDB();

  const { id } = await context.params;

  try {
    const formData = await req.formData();
    const file = formData.get("image") as File | null;

    const existing = await Gallery.findById(id);

    let imagePath = existing.image;

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = Date.now() + "-" + file.name;

      const uploadDir = path.join(process.cwd(), "public/uploads");
      const filePath = path.join(uploadDir, fileName);

      fs.writeFileSync(filePath, buffer);

      imagePath = `/uploads/${fileName}`;

      // delete old image
      const oldPath = path.join(process.cwd(), "public", existing.image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    const updated = await Gallery.findByIdAndUpdate(
      id,
      {
        title: formData.get("title"),
        category: formData.get("category"),
        image: imagePath,
      },
      { new: true }
    );

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

// DELETE
export async function DELETE(req: Request, context: any) {
  await connectDB();

  const { id } = await context.params;

  const existing = await Gallery.findById(id);

  if (existing?.image) {
    const filePath = path.join(process.cwd(), "public", existing.image);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }

  await Gallery.findByIdAndDelete(id);

  return NextResponse.json({ success: true });
}