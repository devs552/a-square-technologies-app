import { NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/connectDB"
import JobPosition from "@/lib/models/JobPosition"

export async function GET() {
  await connectDB()
  const jobs = await JobPosition.find().sort({ createdAt: -1 })
  return NextResponse.json({ success: true, data: jobs })
}