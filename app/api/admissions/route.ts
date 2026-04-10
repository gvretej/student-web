import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const apps = await prisma.application.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(apps);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const app = await prisma.application.create({ data });
    return NextResponse.json({ success: true, application: app }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}
