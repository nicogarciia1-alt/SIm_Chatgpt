import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { signAuthToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const { email, password, displayName, role } = await request.json();

  if (!email || !password || !displayName) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // TODO: Save user in PostgreSQL via Prisma.
  const user = { id: `mock-${Date.now()}`, email, displayName, role: role ?? 'BUYER', passwordHash };

  const token = signAuthToken({ userId: user.id, email: user.email, role: user.role });

  return NextResponse.json({ user: { id: user.id, email, displayName, role: user.role }, token }, { status: 201 });
}
