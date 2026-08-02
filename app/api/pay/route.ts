import { NextResponse } from 'next/server';

const DEFAULT_ICEHOST_URL = process.env.ICEHOST_API_URL || 'https://icehost.pl';
const DEFAULT_RETURN_URL = process.env.APP_URL || 'https://domena.pl';

function normalizeOrderId(player: string, packageName: string) {
  const safePlayer = player
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'player';

  return `pay-${Date.now()}-${safePlayer}-${packageName.toLowerCase()}`;
}

function getPackageAmount(packageName: string) {
  if (packageName === 'SVIP') return 20;
  return 10;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      player?: string;
      package?: string;
    };

    const player = body.player?.trim();
    const packageName = body.package?.trim() || 'VIP';

    if (!player) {
      return NextResponse.json(
        { error: 'Brak nicku gracza.' },
        { status: 400 },
      );
    }

    const apiKey = process.env.ICEHOST_API_KEY;
    const icehostUrl = process.env.ICEHOST_API_URL || DEFAULT_ICEHOST_URL;
    const siteUrl = process.env.APP_URL || DEFAULT_RETURN_URL;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Brak konfiguracji klucza ICEHOST_API_KEY.' },
        { status: 500 },
      );
    }

    const orderId = normalizeOrderId(player, packageName);
    const amount = getPackageAmount(packageName);

    console.log('[ICEHOST] Request payload:', {
      url: icehostUrl,
      amount,
      order_id: orderId,
      description: `Ranga dla ${player}`,
      url_return: siteUrl,
      url_webhook: siteUrl,
    });

    const response = await fetch(icehostUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        amount,
        order_id: orderId,
        description: `Ranga dla ${player}`,
        url_return: siteUrl,
        url_webhook: siteUrl,
      }),
    });

    const rawText = await response.text().catch(() => '');
    console.log('[ICEHOST] Upstream response status:', response.status);
    console.log('[ICEHOST] Upstream response body:', rawText);
    let data: {
      payment_url?: string;
      url?: string;
      checkout_url?: string;
      error?: string;
      message?: string;
    } | null = null;

    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = null;
    }

    if (!response.ok) {
      console.error('[ICEHOST] Upstream error payload:', data);
      return NextResponse.json(
        {
          error: data?.error || data?.message || rawText || 'Nie udało się wysłać żądania do IceHost.',
        },
        { status: response.status || 500 },
      );
    }

    const paymentUrl = data?.payment_url || data?.url || data?.checkout_url;

    if (!paymentUrl) {
      return NextResponse.json(
        { error: 'IceHost zwrócił pusty adres płatności.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ payment_url: paymentUrl });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Nieoczekiwany błąd serwera.',
      },
      { status: 500 },
    );
  }
}
