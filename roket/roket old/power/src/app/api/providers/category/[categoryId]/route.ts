// src/app/api/providers/category/[categoryId]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/utils/db';
import Provider from '@/models/provider';

export async function GET(
  request: NextRequest,
  { params }: { params: { categoryId: string } }
) {
  try {
    await connectDB();
    
    const categoryId = params.categoryId;
    
    // Find providers that include this category in their categories array
    const providers = await Provider.find({ 
      categories: { $in: [categoryId] },
      verified: true 
    }).select('-password -bankDetails');
    
    return NextResponse.json(providers);
  } catch (error) {
    console.error('Error fetching providers by category:', error);
    return NextResponse.json(
      { error: 'Failed to fetch providers' },
      { status: 500 }
    );
  }
}