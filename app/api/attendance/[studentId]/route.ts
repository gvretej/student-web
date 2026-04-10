import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { studentId: string } }
) {
  try {
    const studentId = params.studentId;
    const attendance = await prisma.attendance.findMany({ 
      where: { studentId } 
    });
    return NextResponse.json(attendance);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
