// lib/models/ContactRequest.ts
import mongoose, { Schema, Document } from 'mongoose'

export interface IContactRequest extends Document {
  name: string
  email: string
  phone?: string
  message: string
  status: 'new' | 'contacted'
  createdAt: Date
}

const ContactRequestSchema = new Schema<IContactRequest>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'contacted'], default: 'new' },
  },
  { timestamps: true }
)

export default mongoose.models.ContactRequest ||
  mongoose.model<IContactRequest>('ContactRequest', ContactRequestSchema)