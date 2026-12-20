import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const invoices = await db.invoice.findMany({
      include: {
        items: true,
        payments: true,
      },
      orderBy: { created_at: 'desc' },
    });

    return NextResponse.json(invoices);
  } catch (error) {
    console.error('Get invoices error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const invoice = await db.invoice.create({
      data: {
        number: data.number,
        date: data.date,
        name: data.name,
        address: data.address,
        city: data.city,
        nameNumber: data.nameNumber,
        nameDate: data.nameDate,
        total: data.total,
        amountPaid: data.amountPaid,
        amountInWords: data.amountInWords,
        numberValue: data.numberValue,
        user_id: '1', // Mock user ID
        items: {
          create: data.items.map((item: any) => ({
            description: item.description,
            rate: item.rate,
            amount: item.amount,
          })),
        },
        payments: {
          create: data.payments.map((payment: any) => ({
            date: payment.date,
            amount: payment.amount,
            method: payment.method,
          })),
        },
      },
      include: {
        items: true,
        payments: true,
      },
    });

    return NextResponse.json(invoice, { status: 201 });
  } catch (error) {
    console.error('Create invoice error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}