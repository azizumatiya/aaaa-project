// src/app/api/providers/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/utils/db';
import Provider from '@/models/provider';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    const providerId = params.id;
    
    // Find provider by ID
    const provider = await Provider.findById(providerId).select('-password -bankDetails');
    
    if (!provider) {
      return NextResponse.json(
        { error: 'Provider not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(provider);
  } catch (error) {
    console.error('Error fetching provider:', error);
    return NextResponse.json(
      { error: 'Failed to fetch provider' },
      { status: 500 }
    );
  }
}