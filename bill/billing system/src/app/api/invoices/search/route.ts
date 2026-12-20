import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name');
    const address = searchParams.get('address');

    let whereClause = {};
    
    if (name) {
      whereClause = {
        ...whereClause,
        name: {
          contains: name,
          mode: 'insensitive',
        },
      };
    }
    
    if (address) {
      whereClause = {
        ...whereClause,
        address: {
          contains: address,
          mode: 'insensitive',
        },
      };
    }

    const invoices = await db.invoice.findMany({
      where: whereClause,
      include: {
        items: true,
        payments: true,
      },
      orderBy: { created_at: 'desc' },
    });

    return NextResponse.json(invoices);
  } catch (error) {
    console.error('Search invoices error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}