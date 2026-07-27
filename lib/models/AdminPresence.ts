// lib/models/AdminPresence.ts
import mongoose, { Schema, Document } from 'mongoose'

export interface IAdminPresence extends Document {
  adminId: string
  adminName: string
  lastSeenAt: Date
}

const AdminPresenceSchema = new Schema<IAdminPresence>(
  {
    adminId: { type: String, required: true, unique: true },
    adminName: { type: String, required: true },
    lastSeenAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
)

export default mongoose.models.AdminPresence ||
  mongoose.model<IAdminPresence>('AdminPresence', AdminPresenceSchema)