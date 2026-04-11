import { NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/connectDB";
import Blog from "@/lib/models/Blog";

export async function GET(_: NextRequest, context: { params: Promise<{ slug: string }> }) {
  await connectDB()

  const blog = await Blog.findOne({ slug: (await context.params).slug, status: "published" })
  if (!blog) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 })

  return NextResponse.json({ success: true, data: blog })
}