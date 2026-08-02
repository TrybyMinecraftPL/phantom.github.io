'use client';

import { FormEvent, useState } from 'react';

type PackageOption = 'VIP' | 'SVIP';

const packagePrices: Record<PackageOption, number> = {
  VIP: 10,
  SVIP: 20,
};

export default function TestPlatnosciPage() {
  const [player, setPlayer] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<PackageOption>('VIP');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!player.trim()) {
      setError('Podaj nick gracza.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/pay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          player: player.trim(),
          package: selectedPackage,
        }),
      });

      const data = (await response.json()) as {
        payment_url?: string;
        error?: string;
      };

      if (!response.ok || !data.payment_url) {
        throw new Error(data.error || 'Nie udało się utworzyć płatności.');
      }

      window.location.href = data.payment_url;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Test płatności</p>
          <h1 className="mt-2 text-2xl font-bold text-white">Kup rangę</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="player" className="mb-2 block text-sm font-medium text-slate-200">
              Nick z gry
            </label>
            <input
              id="player"
              type="text"
              value={player}
              onChange={(event) => setPlayer(event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
              placeholder="np. Gracz123"
            />
          </div>

          <div>
            <label htmlFor="package" className="mb-2 block text-sm font-medium text-slate-200">
              Wybór pakietu
            </label>
            <select
              id="package"
              value={selectedPackage}
              onChange={(event) => setSelectedPackage(event.target.value as PackageOption)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            >
              {(['VIP', 'SVIP'] as PackageOption[]).map((option) => (
                <option key={option} value={option}>
                  {option} - {packagePrices[option]} PLN
                </option>
              ))}
            </select>
          </div>

          {error ? (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-cyan-200"
          >
            {loading ? 'Trwa generowanie płatności...' : 'Kup teraz'}
          </button>
        </form>
      </div>
    </main>
  );
}
