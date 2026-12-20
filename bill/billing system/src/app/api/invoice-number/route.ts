import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const lastInvoice = await db.invoice.findFirst({
      orderBy: { created_at: 'desc' },
    });

    let newNumber = 'G2FEE001';
    if (lastInvoice && lastInvoice.number.startsWith('G2FEE')) {
      const lastNumber = parseInt(lastInvoice.number.replace('G2FEE', ''));
      newNumber = `G2FEE${(lastNumber + 1).toString().padStart(3, '0')}`;
    }

    return NextResponse.json({ number: newNumber });
  } catch (error) {
    console.error('Generate invoice number error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}