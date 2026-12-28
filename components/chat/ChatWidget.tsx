// components/chat/ChatWidget.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send, Loader2, CheckCircle2 } from 'lucide-react'

interface Message {
  _id: string
  senderId: string
  senderName: string
  senderRole: 'user' | 'admin'
  text: string
  createdAt: string
}

interface Conversation {
  _id: string
  assignedAdminName?: string
  status: string
}

type WidgetState = 'checking' | 'name-form' | 'chat' | 'contact-form' | 'contact-sent'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [widgetState, setWidgetState] = useState<WidgetState>('checking')
  const [visitorId, setVisitorId] = useState<string | null>(null)
  const [visitorName, setVisitorName] = useState('')
  const [nameInput, setNameInput] = useState('')

  const [conversation, setConversation] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)

  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [contactSubmitting, setContactSubmitting] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const pollRef = useRef<NodeJS.Timeout | null>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // Get or create visitor ID on mount
  useEffect(() => {
    fetch('/api/chat/visitor')
      .then((res) => res.json())
      .then((data) => setVisitorId(data.visitorId))
      .catch(() => {})

    const savedName = localStorage.getItem('chat_visitor_name')
    if (savedName) setVisitorName(savedName)
  }, [])

  const checkAdminAndStart = async (name: string) => {
    setWidgetState('checking')
    try {
      const statusRes = await fetch('/api/chat/admin/status')
      const statusData = await statusRes.json()

      if (!statusData.online) {
        setWidgetState('contact-form')
        setContactForm((f) => ({ ...f, name }))
        return
      }

      const convRes = await fetch('/api/chat/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId, name }),
      })
      const convData = await convRes.json()
      if (!convRes.ok) throw new Error(convData.message)

      setConversation(convData.conversation)
      setWidgetState('chat')
      loadMessages(convData.conversation._id)
    } catch (err) {
      console.error('[ChatWidget] error:', err)
      setWidgetState('contact-form')
    }
  }

  const loadMessages = async (conversationId: string) => {
    try {
      const res = await fetch(`/api/chat/conversations/${conversationId}/messages`)
      const data = await res.json()
      if (res.ok) setMessages(data.messages)
    } catch (err) {
      console.error('[ChatWidget] loadMessages error:', err)
    }
  }

  useEffect(() => {
    if (!isOpen || !visitorId || widgetState !== 'checking') return

    if (visitorName) {
      checkAdminAndStart(visitorName)
    } else {
      setWidgetState('name-form')
    }
  }, [isOpen, visitorId])

  useEffect(() => {
    if (widgetState === 'chat' && conversation) {
      pollRef.current = setInterval(() => loadMessages(conversation._id), 3000)
      return () => {
        if (pollRef.current) clearInterval(pollRef.current)
      }
    }
  }, [widgetState, conversation])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleNameSubmit = () => {
    if (!nameInput.trim()) return
    localStorage.setItem('chat_visitor_name', nameInput.trim())
    setVisitorName(nameInput.trim())
    checkAdminAndStart(nameInput.trim())
  }

  const handleSend = async () => {
    if (!input.trim() || !conversation || sending) return
    setSending(true)
    const text = input.trim()
    setInput('')

    try {
      const res = await fetch(`/api/chat/conversations/${conversation._id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      if (res.ok) await loadMessages(conversation._id)
    } catch (err) {
      console.error('[ChatWidget] send error:', err)
    } finally {
      setSending(false)
    }
  }

  const handleContactSubmit = async () => {
    if (!contactForm.name || !contactForm.email || !contactForm.message) return
    setContactSubmitting(true)
    try {
      const res = await fetch('/api/chat/contact-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      })
      if (res.ok) setWidgetState('contact-sent')
    } catch (err) {
      console.error('[ChatWidget] contact submit error:', err)
    } finally {
      setContactSubmitting(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 w-[calc(100vw-3rem)] sm:w-96 h-[500px] max-h-[70vh] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div>
              <p className="font-semibold text-sm">
                {widgetState === 'chat' && conversation?.assignedAdminName
                  ? `Chatting with ${conversation.assignedAdminName}`
                  : 'Live Support'}
              </p>
              {widgetState === 'chat' && (
                <p className="text-xs opacity-80 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> Online
                </p>
              )}
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-70">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {widgetState === 'checking' && (
              <div className="h-full flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            )}

            {widgetState === 'name-form' && (
              <div className="p-5 space-y-4">
                <p className="text-sm text-muted-foreground">What's your name so we know who we're chatting with?</p>
                <input
                  type="text"
                  placeholder="Your name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  autoFocus
                />
                <button
                  onClick={handleNameSubmit}
                  disabled={!nameInput.trim()}
                  className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold disabled:opacity-50"
                >
                  Start Chat
                </button>
              </div>
            )}

            {widgetState === 'chat' && (
              <div className="p-4 space-y-3">
                {messages.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground py-8">
                    Send a message to start the conversation.
                  </p>
                )}
                {messages.map((msg) => {
                  const isMine = msg.senderRole === 'user'
                  return (
                    <div key={msg._id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                          isMine
                            ? 'bg-primary text-primary-foreground rounded-br-sm'
                            : 'bg-muted text-foreground rounded-bl-sm'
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
            )}

            {widgetState === 'contact-form' && (
              <div className="p-5 space-y-4">
                <p className="text-sm text-muted-foreground">
                  No admin is online right now. Leave your details and we'll contact you in a while.
                </p>
                <input
                  type="text"
                  placeholder="Your name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <textarea
                  placeholder="How can we help?"
                  rows={3}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <button
                  onClick={handleContactSubmit}
                  disabled={contactSubmitting || !contactForm.name || !contactForm.email || !contactForm.message}
                  className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {contactSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Message'}
                </button>
              </div>
            )}

            {widgetState === 'contact-sent' && (
              <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-primary mb-3" />
                <p className="font-semibold text-foreground mb-1">Message sent!</p>
                <p className="text-sm text-muted-foreground">We will contact you in a while.</p>
              </div>
            )}
          </div>

          {widgetState === 'chat' && (
            <div className="border-t border-border p-3 flex items-center gap-2 flex-shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button
                onClick={handleSend}
                disabled={sending || !input.trim()}
                className="w-9 h-9 flex-shrink-0 bg-primary text-primary-foreground rounded-lg flex items-center justify-center disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="neon-notification w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  )
}