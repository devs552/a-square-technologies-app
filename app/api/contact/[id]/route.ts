import { NextRequest, NextResponse } from "next/server"
import Contact from "@/lib/models/Contact"
import connectDB from "@/lib/connectDB"

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  await connectDB()
  try {
    await Contact.findByIdAndDelete(params.id)
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 })
  }
}