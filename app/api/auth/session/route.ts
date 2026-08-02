import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getCookieName } from '@/lib/jwt';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const cookieName = getCookieName();
  const token = request.cookies.get(cookieName)?.value;

  if (!token) {
    return NextResponse.json({ user: null });
  }

  const payload = verifyToken(token);

  if (!payload) {
    return NextResponse.json({ user: null });
  }

  return NextResponse.json({
    user: {
      id: payload.userId,
      username: payload.username,
      avatar: payload.avatar,
    },
  });
}