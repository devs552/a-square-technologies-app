// lib/models/Message.ts
import mongoose, { Schema, Document } from 'mongoose'

export interface IMessage extends Document {
  conversationId: string
  senderId: string
  senderName: string
  senderRole: 'user' | 'admin'
  text: string
  createdAt: Date
}

const MessageSchema = new Schema<IMessage>(
  {
    conversationId: { type: String, required: true, index: true },
    senderId: { type: String, required: true },
    senderName: { type: String, required: true },
    senderRole: { type: String, enum: ['user', 'admin'], required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
)

export default mongoose.models.Message ||
  mongoose.model<IMessage>('Message', MessageSchema)