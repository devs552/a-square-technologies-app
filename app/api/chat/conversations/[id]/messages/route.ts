// app/api/chat/conversations/[id]/messages/route.ts
import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/connectDB'
import Conversation from '@/lib/models/Conversation'
import Message from '@/lib/models/Message'
import { getUserFromRequest } from '@/lib/auth'

export async function GET(req: NextRequest, context: any) {
  await connectDB()

  try {
    const { id } = await context.params
    const conversation = await Conversation.findById(id)
    if (!conversation) return NextResponse.json({ success: false, message: 'Conversation not found' }, { status: 404 })

    // Determine if this is an admin (authenticated) or the visitor (cookie match)
    const admin = await getUserFromRequest(req)
    const visitorId = req.cookies.get('chat_visitor_id')?.value

    const isAdmin = admin?.role === 'admin'
    const isOwningVisitor = !isAdmin && visitorId && conversation.userId === visitorId

    if (!isAdmin && !isOwningVisitor) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    }

    const messages = await Message.find({ conversationId: id }).sort({ createdAt: 1 }).lean()

    if (isAdmin) conversation.unreadByAdmin = 0
    else conversation.unreadByUser = 0
    await conversation.save()

    return NextResponse.json({ success: true, conversation, messages })
  } catch (error) {
    console.error('[chat messages GET] error:', error)
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest, context: any) {
  await connectDB()

  try {
    const { id } = await context.params
    const body = await req.json()
    const text = (body?.text || '').toString().trim()
    if (!text) return NextResponse.json({ success: false, message: 'Message text is required' }, { status: 400 })

    const conversation = await Conversation.findById(id)
    if (!conversation) return NextResponse.json({ success: false, message: 'Conversation not found' }, { status: 404 })

    const admin = await getUserFromRequest(req)
    const visitorId = req.cookies.get('chat_visitor_id')?.value

    const isAdmin = admin?.role === 'admin'
    const isOwningVisitor = !isAdmin && visitorId && conversation.userId === visitorId

    if (!isAdmin && !isOwningVisitor) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 })
    }

    const message = await Message.create({
      conversationId: id,
      senderId: isAdmin ? admin!.id : visitorId,
      senderName: isAdmin ? admin!.name : conversation.userName,
      senderRole: isAdmin ? 'admin' : 'user',
      text,
    })

    conversation.lastMessage = text
    conversation.lastMessageAt = new Date()
    conversation.status = 'open'

    if (isAdmin) {
      conversation.unreadByUser += 1
      if (!conversation.assignedAdminId) {
        conversation.assignedAdminId = admin!.id
        conversation.assignedAdminName = admin!.name
      }
    } else {
      conversation.unreadByAdmin += 1
    }

    await conversation.save()

    return NextResponse.json({ success: true, message })
  } catch (error) {
    console.error('[chat messages POST] error:', error)
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 })
  }
}