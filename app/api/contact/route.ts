import { NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/connectDB";
import Contact from "@/lib/models/Contact"
import { sendContactEmails } from "@/lib/sendContactEmails"

export async function GET(req: NextRequest) {
  await connectDB()
  const { searchParams } = new URL(req.url)

  const page  = Math.max(1, parseInt(searchParams.get("page")  || "1"))
  const limit = Math.max(1, parseInt(searchParams.get("limit") || "50"))
  const search = searchParams.get("search") || ""

  const query = search
    ? {
        $or: [
          { name:    { $regex: search, $options: "i" } },
          { email:   { $regex: search, $options: "i" } },
          { subject: { $regex: search, $options: "i" } },
          { company: { $regex: search, $options: "i" } },
        ],
      }
    : {}

  const [data, total] = await Promise.all([
    Contact.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Contact.countDocuments(query),
  ])

  return NextResponse.json({ success: true, data, total })
}

export async function POST(req: NextRequest) {
  await connectDB()
  try {
    const body = await req.json()
    const { name, email, phone, company, subject, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email, subject and message are required." },
        { status: 400 }
      )
    }

    const contact = await Contact.create({ name, email, phone, company, subject, message })
    await sendContactEmails({ name, email, phone, company, subject, message })
    return NextResponse.json({ success: true, data: contact }, { status: 201 })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Contact submission failed."
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}