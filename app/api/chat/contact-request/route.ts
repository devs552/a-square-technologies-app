// app/api/chat/contact-request/route.ts
import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/connectDB'
import ContactRequest from '@/lib/models/ContactRequest'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ message: 'Name, email, and message are required' }, { status: 400 })
    }

    await connectDB()

    await ContactRequest.create({ name, email, phone, message })

    return NextResponse.json({
      success: true,
      message: 'Thanks — we will contact you shortly.',
    })
  } catch (error) {
    console.error('[chat contact-request] error:', error)
    return NextResponse.json({ message: 'Failed to submit request' }, { status: 500 })
  }
}