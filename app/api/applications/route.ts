import { NextRequest, NextResponse } from "next/server"
import { writeFile, mkdir } from "fs/promises"
import path from "path"

import JobApplication from "@/lib/models/JobApplication"
import connectDB from "@/lib/connectDB"

export async function GET(req: NextRequest) {
  await connectDB()
  const { searchParams } = new URL(req.url)
  const jobId  = searchParams.get("jobId")
  const search = searchParams.get("search") || ""
  const page   = Math.max(1, parseInt(searchParams.get("page") || "1"))
  const limit  = 50

  const query: any = {}
  if (jobId)  query.jobId = jobId
  if (search) query.$or = [
    { name:     { $regex: search, $options: "i" } },
    { email:    { $regex: search, $options: "i" } },
    { jobTitle: { $regex: search, $options: "i" } },
  ]

  const [data, total] = await Promise.all([
    JobApplication.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    JobApplication.countDocuments(query),
  ])

  return NextResponse.json({ success: true, data, total })
}

export async function POST(req: NextRequest) {
  await connectDB()
  try {
    const formData   = await req.formData()
    const jobId      = formData.get("jobId") as string
    const jobTitle   = formData.get("jobTitle") as string
    const name       = formData.get("name") as string
    const email      = formData.get("email") as string
    const phone      = formData.get("phone") as string
    const location   = formData.get("location") as string
    const experience = formData.get("experience") as string
    const linkedin   = formData.get("linkedin") as string
    const portfolio  = formData.get("portfolio") as string
    const coverLetter = formData.get("coverLetter") as string
    const resumeFile = formData.get("resume") as File

    if (!resumeFile || resumeFile.size === 0)
      return NextResponse.json({ success: false, message: "Resume is required." }, { status: 400 })

    const bytes  = await resumeFile.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const dir    = path.join(process.cwd(), "public", "uploads", "resumes")
    await mkdir(dir, { recursive: true })
    const filename = `${Date.now()}-${resumeFile.name.replace(/\s+/g, "-")}`
    await writeFile(path.join(dir, filename), buffer)

    const application = await JobApplication.create({
      jobId, jobTitle, name, email, phone, location,
      experience, linkedin, portfolio, coverLetter,
      resume: `/uploads/resumes/${filename}`,
    })

    return NextResponse.json({ success: true, data: application }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 })
  }
}