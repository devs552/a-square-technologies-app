// app/api/chat/conversations/route.ts
import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/connectDB'
import Conversation from '@/lib/models/Conversation'
import { getUserFromRequest } from '@/lib/auth' // admin-only auth, used just for GET (admin inbox)

// GET: admin only — list all conversations
export async function GET(req: NextRequest) {
  const admin = await getUserFromRequest(req)
  console.log("admin ",admin)
  if (!admin || admin.role !== 'admin') {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
  }

  await connectDB()

  try {
    const conversations = await Conversation.find({}).sort({ lastMessageAt: -1 }).lean()
    return NextResponse.json({ success: true, conversations })
  } catch (error) {
    console.error('[chat conversations GET] error:', error)
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 })
  }
}

// POST: visitor starts/gets their conversation — NO auth, just visitorId + name
export async function POST(req: NextRequest) {
  await connectDB()

  try {
    const body = await req.json()
    const { visitorId, name, email } = body

    if (!visitorId || !name) {
      return NextResponse.json({ success: false, message: 'visitorId and name are required' }, { status: 400 })
    }

    let conversation = await Conversation.findOne({ userId: visitorId, status: 'open' })

    if (!conversation) {
      conversation = await Conversation.create({
        userId: visitorId,
        userName: name,
        userEmail: email || undefined,
        status: 'open',
      })
    }

    return NextResponse.json({ success: true, conversation })
  } catch (error) {
    console.error('[chat conversations POST] error:', error)
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 })
  }
}