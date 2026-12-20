import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const invoice = await db.invoice.findUnique({
      where: { id: params.id },
      include: {
        items: true,
        payments: true,
      },
    });

    if (!invoice) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }

    return NextResponse.json(invoice);
  } catch (error) {
    console.error('Get invoice error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json();

    // First, delete existing items and payments
    await db.item.deleteMany({
      where: { invoiceId: params.id },
    });

    await db.payment.deleteMany({
      where: { invoiceId: params.id },
    });

    // Then update the invoice with new data
    const invoice = await db.invoice.update({
      where: { id: params.id },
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
        updated_at: new Date(),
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

    return NextResponse.json(invoice);
  } catch (error) {
    console.error('Update invoice error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.invoice.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Invoice deleted successfully' });
  } catch (error) {
    console.error('Delete invoice error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}