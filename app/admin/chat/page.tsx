// app/admin/chat/page.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { AdminSidebar } from '@/components/admin-sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Send, Loader2, Search, MessageCircle, Circle } from 'lucide-react'

interface Conversation {
  _id: string
  userName: string
  userEmail?: string
  status: string
  lastMessage: string
  lastMessageAt: string
  unreadByAdmin: number
  assignedAdminName?: string
}

interface Message {
  _id: string
  senderId: string
  senderName: string
  senderRole: 'user' | 'admin'
  text: string
  createdAt: string
}

export default function AdminChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const heartbeatRef = useRef<NodeJS.Timeout | null>(null)
  const pollConvRef = useRef<NodeJS.Timeout | null>(null)
  const pollMsgRef = useRef<NodeJS.Timeout | null>(null)
const getAdminHeaders = () => {
  const adminId = localStorage.getItem("adminId");

  return {
    "x-admin-id": adminId || "",
  };
};
useEffect(() => {
  const sendHeartbeat = () => {
    const adminId = localStorage.getItem("adminId");

    fetch("/api/chat/admin/heartbeat", {
      method: "POST",
      headers: {
      ...getAdminHeaders(),
      },
    }).catch(() => {});
  };

  sendHeartbeat();

  heartbeatRef.current = setInterval(sendHeartbeat, 30000);

  return () => {
    if (heartbeatRef.current) {
      clearInterval(heartbeatRef.current);
    }
  };
}, []);

  const loadConversations = async () => {
    try {
     const res = await fetch("/api/chat/conversations", {
  headers: {
    ...getAdminHeaders(),
  },
});
      const data = await res.json()
      if (res.ok) setConversations(data.conversations)
    } catch (err) {
      console.error('[AdminChat] loadConversations error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadConversations()
    pollConvRef.current = setInterval(loadConversations, 5000)
    return () => {
      if (pollConvRef.current) clearInterval(pollConvRef.current)
    }
  }, [])

  const loadMessages = async (id: string) => {
    try {
      const res = await fetch(`/api/chat/conversations/${id}/messages`, {
  headers: {
    ...getAdminHeaders(),
  },
});
      const data = await res.json()
      if (res.ok) setMessages(data.messages)
    } catch (err) {
      console.error('[AdminChat] loadMessages error:', err)
    }
  }

  useEffect(() => {
    if (!selectedId) return
    loadMessages(selectedId)
    if (pollMsgRef.current) clearInterval(pollMsgRef.current)
    pollMsgRef.current = setInterval(() => loadMessages(selectedId), 3000)
    return () => {
      if (pollMsgRef.current) clearInterval(pollMsgRef.current)
    }
  }, [selectedId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || !selectedId || sending) return
    setSending(true)
    const text = input.trim()
    setInput('')

    try {
      const res = await fetch(`/api/chat/conversations/${selectedId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',  ...getAdminHeaders(), },
        body: JSON.stringify({ text }),
      })
      if (res.ok) {
        await loadMessages(selectedId)
        await loadConversations()
      }
    } catch (err) {
      console.error('[AdminChat] send error:', err)
    } finally {
      setSending(false)
    }
  }

  const filteredConversations = conversations.filter(
    (c) =>
      c.userName.toLowerCase().includes(search.toLowerCase()) ||
      (c.userEmail || '').toLowerCase().includes(search.toLowerCase())
  )

  const selectedConversation = conversations.find((c) => c._id === selectedId)
  const totalUnread = conversations.reduce((sum, c) => sum + (c.unreadByAdmin || 0), 0)

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Live Chat</h1>
              <p className="text-muted-foreground">Chat with website visitors in real time.</p>
            </div>
            <Badge variant="secondary" className="text-sm px-4 py-2">
              {totalUnread > 0 ? `${totalUnread} unread` : `${conversations.length} conversations`}
            </Badge>
          </div>

          <Card className="overflow-hidden">
            <div className="flex h-[calc(100vh-14rem)] min-h-[500px]">
              {/* Conversation list */}
              <div className="w-full sm:w-80 border-r border-border flex flex-col flex-shrink-0">
                <div className="p-4 border-b border-border">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search visitors..."
                      className="pl-9"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                  {loading ? (
                    <div className="space-y-3 p-4">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-16 bg-muted animate-pulse rounded-lg" />
                      ))}
                    </div>
                  ) : filteredConversations.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                      <MessageCircle className="w-10 h-10 text-muted-foreground/40 mb-3" />
                      <p className="text-sm text-muted-foreground">No conversations yet.</p>
                    </div>
                  ) : (
                    filteredConversations.map((conv) => (
                      <button
                        key={conv._id}
                        onClick={() => setSelectedId(conv._id)}
                        className={`w-full text-left px-4 py-3 border-b border-border/50 hover:bg-muted/50 transition-colors ${
                          selectedId === conv._id ? 'bg-muted' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1 gap-2">
                          <p className="font-medium text-sm text-foreground truncate">{conv.userName}</p>
                          {conv.unreadByAdmin > 0 && (
                            <span className="w-5 h-5 flex items-center justify-center bg-primary text-primary-foreground text-[10px] font-semibold rounded-full flex-shrink-0">
                              {conv.unreadByAdmin}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{conv.lastMessage || 'No messages yet'}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">
                          {conv.lastMessageAt
                            ? new Date(conv.lastMessageAt).toLocaleString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })
                            : ''}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Message thread */}
              <div className="flex-1 flex flex-col min-w-0 bg-muted/10">
                {!selectedConversation ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                    <MessageCircle className="w-12 h-12 text-muted-foreground/30 mb-3" />
                    <p className="text-sm text-muted-foreground">Select a conversation to start chatting.</p>
                  </div>
                ) : (
                  <>
                    <div className="p-4 border-b border-border flex-shrink-0 bg-card">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
                          {selectedConversation.userName?.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground truncate">{selectedConversation.userName}</p>
                          <p className="text-xs text-muted-foreground truncate">
                            {selectedConversation.userEmail || 'Website visitor'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                      {messages.map((msg) => {
                        const isMine = msg.senderRole === 'admin'
                        return (
                          <div key={msg._id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                            <div
                              className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm ${
                                isMine
                                  ? 'bg-primary text-primary-foreground rounded-br-sm'
                                  : 'bg-card border border-border text-foreground rounded-bl-sm'
                              }`}
                            >
                              {!isMine && <p className="text-xs font-semibold opacity-70 mb-0.5">{msg.senderName}</p>}
                              <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                              <p className="text-[10px] opacity-60 mt-1">
                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        )
                      })}
                      <div ref={messagesEndRef} />
                    </div>

                    <div className="border-t border-border p-3 flex items-center gap-2 flex-shrink-0 bg-card">
                      <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a reply..."
                        className="flex-1"
                      />
                      <Button
                        onClick={handleSend}
                        disabled={sending || !input.trim()}
                        size="icon"
                        className="flex-shrink-0"
                      >
                        {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}