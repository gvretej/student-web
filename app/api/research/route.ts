import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const research = await prisma.research.findMany();
    return NextResponse.json(research);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
