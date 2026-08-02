import { NextRequest, NextResponse } from 'next/server';
import { getCookieName } from '@/lib/jwt';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const cookieName = getCookieName();
  const response = NextResponse.redirect(new URL('/', request.url));

  response.cookies.set(cookieName, '', {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });

  return response;
}