import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const clientId = process.env.DISCORD_CLIENT_ID || '1529598118943916164';
  const redirectUri = encodeURIComponent(
    process.env.DISCORD_REDIRECT_URI || 'http://localhost:3000/api/auth/callback'
  );

  const url = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=identify+email+guilds.join`;

  return NextResponse.redirect(url);
}