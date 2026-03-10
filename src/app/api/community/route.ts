import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    const communities = await prisma.community.findMany({
      where: {
        isActive: true,
        ...(type && type !== 'ALL' ? { type: type as never } : {}),
      },
      include: { _count: { select: { members: true } } },
      orderBy: { memberCount: 'desc' },
    });

    return NextResponse.json({ communities });
  } catch (error) {
    console.error('Community API error:', error);
    return NextResponse.json({ error: 'Failed to fetch communities' }, { status: 500 });
  }
}
