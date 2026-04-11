import { NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/connectDB"
import JobPosition from "@/lib/models/JobPosition"

export async function GET() {
  await connectDB()
  const jobs = await JobPosition.find({ isActive: true }).sort({ createdAt: -1 })
  return NextResponse.json({ success: true, data: jobs })
}

export async function POST(req: NextRequest) {
  await connectDB()
  try {
    const body = await req.json()
    const job = await JobPosition.create(body)
    return NextResponse.json({ success: true, data: job }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 })
  }
}