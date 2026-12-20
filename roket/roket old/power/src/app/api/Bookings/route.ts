import { NextResponse } from "next/server";
import connectDB from "@/utils/db";
import Booking from "@/models/Booking";

export async function POST(request: Request) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    const {
      providerId,
      customerId,
      service,
      price,
      date,
      time,
      notes
    } = body;
    
    if (!providerId || !customerId || !service || !price || !date || !time) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }
    
    const booking = await Booking.create({
      providerId,
      customerId,
      service,
      price,
      date,
      time,
      notes: notes || "",
      status: "pending"
    });
    
    return NextResponse.json({
      success: true,
      data: booking,
    });
  } catch (err: any) {
    console.error("POST /api/bookings ERROR:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}