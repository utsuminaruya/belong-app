import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const format = searchParams.get('format');

    const events = await prisma.event.findMany({
      where: {
        ...(type && type !== 'ALL' ? { type: type as never } : {}),
        ...(format && format !== 'ALL' ? { format: format as never } : {}),
        date: { gte: new Date() },
      },
      orderBy: { date: 'asc' },
      take: 20,
    });

    return NextResponse.json({ events });
  } catch (error) {
    console.error('Events API error:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}
