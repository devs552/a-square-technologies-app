// app/api/chat/visitor/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'crypto'

const VISITOR_COOKIE = 'chat_visitor_id'
const ONE_YEAR = 60 * 60 * 24 * 365

export async function GET(req: NextRequest) {
  const existing = req.cookies.get(VISITOR_COOKIE)?.value

  if (existing) {
    return NextResponse.json({ success: true, visitorId: existing })
  }

  const visitorId = randomUUID()
  const res = NextResponse.json({ success: true, visitorId })

  res.cookies.set(VISITOR_COOKIE, visitorId, {
    maxAge: ONE_YEAR,
    httpOnly: false, // needs to be readable if you ever want client-side access; set true if not needed
    sameSite: 'lax',
    path: '/',
  })

  return res
}