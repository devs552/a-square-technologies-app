import { NextRequest, NextResponse } from "next/server"
import JobApplication from "@/lib/models/JobApplication"
import connectDB from "@/lib/connectDB"

export async function PUT(req: NextRequest, context: any) {
    const {id} = await context.params;
  await connectDB()
  const body = await req.json()
  const app  = await JobApplication.findByIdAndUpdate(id, body, { new: true })
  return NextResponse.json({ success: true, data: app })
}

export async function DELETE(_: NextRequest, context: any) {
  await connectDB()
  const { id } = await context.params;
  await JobApplication.findByIdAndDelete(id)
  return NextResponse.json({ success: true })
}