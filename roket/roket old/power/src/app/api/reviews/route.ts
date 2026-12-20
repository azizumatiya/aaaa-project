import { NextResponse } from "next/server";
import connectDB from "@/utils/db";
import Review from "@/models/review";

export async function POST(request: Request) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    const {
      providerId,
      customerId,
      rating,
      comment
    } = body;
    
    if (!providerId || !customerId || !rating || !comment) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }
    
    const review = await Review.create({
      providerId,
      customerId,
      rating,
      comment
    });
    
    return NextResponse.json({
      success: true,
      data: review,
    });
  } catch (err: any) {
    console.error("POST /api/reviews ERROR:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}