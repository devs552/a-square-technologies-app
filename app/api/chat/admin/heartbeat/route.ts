// app/api/chat/admin/heartbeat/route.ts
import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/connectDB'
import AdminPresence from '@/lib/models/AdminPresence'
import { getUserFromRequest } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const user = await getUserFromRequest(req)
  
   console.log("admin here",user)
    if (!user) {
      return NextResponse.json({ message: 'Admin only' }, { status: 403 })
    }

    await connectDB()

    await AdminPresence.findOneAndUpdate(
      { adminId: user.id },
      { adminId: user.id, adminName: user.name || user.email, lastSeenAt: new Date() },
      { upsert: true, new: true }
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[chat heartbeat] error:', error)
    return NextResponse.json({ message: 'Failed to update presence' }, { status: 500 })
  }
}