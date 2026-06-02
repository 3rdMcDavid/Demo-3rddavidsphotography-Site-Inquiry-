import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PATCH(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  db.markContacted(Number(id));
  return NextResponse.json({ success: true });
}
