import { NextRequest, NextResponse } from 'next/server';
import { signAuthToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const { email } = await request.json();
  if (!email) return NextResponse.json({ error: 'Email is required' }, { status: 400 });

  // TODO: Validate credentials against PostgreSQL.
  const mockUser = { id: 'u1', email, role: 'SELLER' as const };
  const token = signAuthToken({ userId: mockUser.id, email: mockUser.email, role: mockUser.role });

  return NextResponse.json({ token, user: mockUser });
}
