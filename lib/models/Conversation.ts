// lib/models/Conversation.ts — same as before, just clarifying userId = visitorId
import mongoose, { Schema, Document } from 'mongoose'

export interface IConversation extends Document {
  userId: string       // visitor cookie ID, not an account ID
  userName: string
  userEmail?: string
  status: 'open' | 'closed'
  assignedAdminId?: string
  assignedAdminName?: string
  lastMessage?: string
  lastMessageAt?: Date
  unreadByAdmin: number
  unreadByUser: number
  createdAt: Date
  updatedAt: Date
}

const ConversationSchema = new Schema<IConversation>(
  {
    userId: { type: String, required: true, index: true },
    userName: { type: String, required: true },
    userEmail: { type: String },
    status: { type: String, enum: ['open', 'closed'], default: 'open' },
    assignedAdminId: { type: String, default: null },
    assignedAdminName: { type: String, default: null },
    lastMessage: { type: String, default: '' },
    lastMessageAt: { type: Date, default: Date.now },
    unreadByAdmin: { type: Number, default: 0 },
    unreadByUser: { type: Number, default: 0 },
  },
  { timestamps: true }
)

export default mongoose.models.Conversation ||
  mongoose.model<IConversation>('Conversation', ConversationSchema)