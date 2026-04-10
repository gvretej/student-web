import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const notices = await prisma.notice.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(notices);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const notice = await prisma.notice.create({ data });
    return NextResponse.json({ success: true, notice }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}
