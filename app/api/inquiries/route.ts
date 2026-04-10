import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(inquiries);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, email, phone, program, message } = await req.json();
    const inquiry = await prisma.inquiry.create({ 
      data: { name, email, phone, program, message } 
    });
    return NextResponse.json({ success: true, inquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}
