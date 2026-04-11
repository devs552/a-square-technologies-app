import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Service from "@/lib/models/Service";

// GET ALL
export async function GET() {
  await connectDB();

  const services = await Service.find().sort({ createdAt: -1 });

  return NextResponse.json({
    success: true,
    data: services,
  });
}

// CREATE
export async function POST(req:any) {
  await connectDB();

  try {
    const body = await req.json();

    const service = await Service.create(body);

    return NextResponse.json({
      success: true,
      data: service,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}