'use client';

export default function PaymentTerms() {
  return (
    <div className="page-shell">
      <div className="content-grid">
        <div className="payment-terms">
          <h1>Regulamin płatności</h1>
          <p className="updated">Ostatnia aktualizacja: 24 lipca 2025</p>

          <section>
            <h2>1. Sposoby płatności</h2>
            <p>Akceptujemy następujące metody płatności za subskrypcje PhantomBot.PL:</p>
            <ul>
              <li><strong>BLIK</strong> - szybki przelew mobilny</li>
              <li><strong>PaySafeCard [PSC]</strong> - karta prepaid</li>
            </ul>
          </section>

          <section>
            <h2>2. Proces płatności przez Discord</h2>
            <p>Wszystkie płatności są realizowane bezpiecznie przez platformę Discord:</p>
            <ol>
              <li>Wybierasz plan subskrypcji na stronie PhantomBot.PL</li>
              <li>Klikasz przycisk płatności i zostajesz przekierowany do bota Discord</li>
              <li>Wysyłasz płatność BLIK lub kod PSC w wiadomości prywatnej do bota</li>
              <li>Bot weryfikuje płatność i aktywuje subskrypcję</li>
              <li>Otrzymujesz potwierdzenie na Discordzie</li>
            </ol>
          </section>

          <section>
            <h2>3. BLIK</h2>
            <p>
              Płatność BLIK polega na podaniu 6-cyfrowego kodu BLIK w wiadomości do bota Discord.
              Kod generujesz w aplikacji bankowej. Płatność jest weryfikowana automatycznie w ciągu 1-2 minut.
            </p>
            <p><strong>Uwaga:</strong> Nie podawaj kodu BLIK nikomu innemu niż oficjalny bot PhantomBot.PL.</p>
          </section>

          <section>
            <h2>4. PaySafeCard [PSC]</h2>
            <p>
              Płatność PaySafeCard polega na wysłaniu 16-cyfrowego kodu PSC w wiadomości do bota Discord.
              Kod znajdziesz na karcie prepaid zakupionej w punkcie sprzedaży.
            </p>
            <p><strong>Uwaga:</strong> Każdy kod PSC może być użyty tylko raz. Upewnij się, że kod nie został wcześniej wykorzystany.</p>
          </section>

          <section>
            <h2>5. Czas realizacji</h2>
            <p>
              Płatności BLIK są weryfikowane automatycznie w ciągu <strong>1-2 minut</strong>.
              Płatności PSC są weryfikowane w ciągu <strong>5-15 minut</strong>.
            </p>
            <p>W przypadku opóźnień skontaktuj się z pomocą techniczną na Discordzie.</p>
          </section>

          <section>
            <h2>6. Zwroty i reklamacje</h2>
            <p>
              Wszystkie płatności są ostateczne. Subskrypcje są aktywowane automatycznie po weryfikacji płatności.
              W przypadku problemów z aktywacją skontaktuj się z pomocą techniczną w ciągu 24 godzin od płatności.
            </p>
          </section>

          <section>
            <h2>7. Bezpieczeństwo</h2>
            <p>
              Płatności są przetwarzane przez zaufanych partnerów. Nie przechowujemy danych kart płatniczych ani kodów BLIK/PSC.
              Wszystkie transakcje są szyfrowane i zgodne z przepisami RODO.
            </p>
          </section>

          <section>
            <h2>8. Kontakt</h2>
            <p>W przypadku pytań dotyczących płatności skontaktuj się z nami:</p>
            <ul>
              <li>Discord: <a href="https://discord.gg/phantombot" target="_blank" rel="noopener noreferrer">discord.gg/phantombot</a></li>
              <li>Email: <strong>platnosci@phantombot.pl</strong></li>
            </ul>
          </section>

          <div className="notice">
            <p>
              <strong>Potwierdzenie:</strong> Wysyłając płatność, potwierdzasz, że zapoznałeś/aś się z regulaminem płatności
              i akceptujesz jego warunki. Wszystkie transakcje są monitorowane pod kątem oszustw.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}