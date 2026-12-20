import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // For now, we'll return a mock user since we don't have session management
    // In a real app, you would verify the session token and return the actual user
    return NextResponse.json({
      id: '1',
      mobile: '1234567890',
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}