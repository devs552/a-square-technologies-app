import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import TeamMember from "@/lib/models/TeamMember";

// UPDATE
export async function PUT(req :any, context:any) {
  await connectDB();

  const { id } = await context.params;
  const body = await req.json();

  const updated = await TeamMember.findByIdAndUpdate(id, body, { new: true });

  return NextResponse.json({ success: true, data: updated });
}

// DELETE
export async function DELETE(req :any, context:any) {
  await connectDB();

  const { id } = await context.params;

  await TeamMember.findByIdAndDelete(id);

  return NextResponse.json({ success: true });
}