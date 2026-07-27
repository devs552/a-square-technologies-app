// app/api/chat/admin/status/route.ts
import { NextResponse } from 'next/server'
import connectDB from '@/lib/connectDB'
import AdminPresence from '@/lib/models/AdminPresence'

// An admin counts as "online" if their heartbeat was within the last 60s
const ONLINE_THRESHOLD_MS = 60 * 1000

export async function GET() {
  try {
    await connectDB()

    const cutoff = new Date(Date.now() - ONLINE_THRESHOLD_MS)
    const onlineAdmins = await AdminPresence.find({ lastSeenAt: { $gte: cutoff } })
      .select('adminId adminName lastSeenAt')
      .lean()

    return NextResponse.json({
      online: onlineAdmins.length > 0,
      admins: onlineAdmins,
    })
  } catch (error) {
    console.error('[chat admin status] error:', error)
    return NextResponse.json({ message: 'Failed to check admin status' }, { status: 500 })
  }
}