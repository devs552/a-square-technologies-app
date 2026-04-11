    import { NextRequest, NextResponse } from "next/server"

import JobPosition from "@/lib/models/JobPosition"
import connectDB from "@/lib/connectDB"
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB()

  const { id } = await context.params

  try {
    const job = await JobPosition.findById(id)

    if (!job) {
      return NextResponse.json(
        { success: false, message: "Job not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: job,
    })
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    )
  }
}
export async function PUT(req: NextRequest, context : any)  {
  await connectDB()
    const { id } = await context.params; // ✅ FIX
  try {
    const body = await req.json()
    const job = await JobPosition.findByIdAndUpdate(id, body, { new: true })
    return NextResponse.json({ success: true, data: job })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, context: any) {
  await connectDB()
  const { id } = await context.params;
  await JobPosition.findByIdAndDelete(id)
  return NextResponse.json({ success: true })
}