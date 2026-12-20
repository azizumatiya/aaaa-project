// src/app/api/reviews/provider/[providerId]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/utils/db';
import Review from '@/models/review';

export async function GET(
  request: NextRequest,
  { params }: { params: { providerId: string } }
) {
  try {
    await connectDB();
    
    const providerId = params.providerId;
    
    // Find reviews for this provider
    const reviews = await Review.find({ providerId }).sort({ date: -1 });
    
    return NextResponse.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}