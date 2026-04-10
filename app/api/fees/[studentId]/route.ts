import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { studentId: string } }
) {
  try {
    const studentId = params.studentId;
    const history = await prisma.feePayment.findMany({ 
      where: { studentId }, 
      orderBy: { createdAt: 'desc' } 
    });
    return NextResponse.json(history);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
