import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const events = await prisma.event.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(events);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const event = await prisma.event.create({ data });
    return NextResponse.json({ success: true, event }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}
