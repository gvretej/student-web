import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function POST(req: Request) {
  try {
    const { studentId, amount, semester, method } = await req.json();
    const payment = await prisma.feePayment.create({ 
      data: { studentId, amount: parseInt(amount), semester, method } 
    });
    return NextResponse.json({ 
      success: true, 
      payment, 
      transactionId: 'TXN' + Date.now() 
    }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Payment failed' }, { status: 500 });
  }
}
