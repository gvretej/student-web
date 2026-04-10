import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function GET() {
  try {
    const [totalInquiries, totalApplications, totalEvents, totalNotices, totalFaculty] = await Promise.all([
      prisma.inquiry.count(), 
      prisma.application.count(), 
      prisma.event.count(), 
      prisma.notice.count(), 
      prisma.faculty.count(),
    ]);
    return NextResponse.json({ totalInquiries, totalApplications, totalEvents, totalNotices, totalFaculty });
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
