import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Service from "@/lib/models/Service";

// UPDATE
export async function PUT(req:any, context:any) {
  await connectDB();

  try {
    const { id } = await context.params;
    const body = await req.json();

    const updated = await Service.findByIdAndUpdate(id, body, {
      new: true,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Service not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updated,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(req:any, context:any) {
  await connectDB();

  try {
    const { id } = await context.params;

    const deleted = await Service.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Service not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Service deleted",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}