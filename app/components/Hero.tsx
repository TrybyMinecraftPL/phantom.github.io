'use client';

interface User {
  id: string;
  username: string;
  avatar: string | null;
}

interface HeroProps {
  user: User | null;
  scrollToSection: (id: string) => void;
}

export default function Hero({ user, scrollToSection }: HeroProps) {
  const inviteUrl = 'https://discord.com/api/oauth2/authorize?client_id=1529598118943916164&permissions=8&scope=bot&guild_id=1530100847441350748';

  const ArrowRight = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  );

  const ExternalLink = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
  );

  const Check = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  );

  const Heart = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  );

  const TrendUp = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
  );

  const Diamond = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
  );

  return (
    <section className="hero reveal">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot"></span> Bot Discord w 100% po polsku
        </p>
        <h1>
          Tickety, ktore <em>działają</em>.<br />Zero komplikacji.
        </h1>
        <p className="hero-text">
          PhantomBot to nowoczesny system ticketow (Tickety) dla Twojego serwera Discord.
          Stworzony w Polsce przez nastoletniego developera &mdash; prosty, szybki i z prawdziwym wsparciem.
        </p>
        <div className="hero-actions">
          {user ? (
            <a className="button button-primary" href={inviteUrl} target="_blank" rel="noopener noreferrer">
              Dodaj bota na serwer <ArrowRight />
            </a>
          ) : (
            <a className="button button-primary" href="/api/auth/login">
              Zaloguj sie przez Discord <ArrowRight />
            </a>
          )}
          <a className="text-link" href="#features" onClick={() => scrollToSection('features')}>
            Zobacz funkcje <ExternalLink />
          </a>
        </div>
        <div className="trust-row">
          <div className="avatar-stack" aria-hidden="true">
            <span>JW</span>
            <span>+</span>
          </div>
          <p>
            <strong>Stworzone w Polsce</strong> przez Jakuba Owca<br />
            Ponad 500 aktywnych serwerow
          </p>
        </div>
      </div>

      <div className="hero-visual reveal reveal-delay" aria-label="Panel zarzadzania botem">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="dashboard-card">
          <div className="dashboard-top">
            <span className="window-dots"><i></i><i></i><i></i></span>
            <span className="live-label"><b></b> PHANTOMBOT ONLINE</span>
          </div>
          <div className="server-title">
            <span className="server-icon-badge"><Diamond /></span>
            <div>
              <small>STATUS BOTA</small>
              <strong>PhantomBot &mdash; Tickety</strong>
            </div>
            <span className="online-badge">Online</span>
          </div>
          <div className="ticket-mini-list">
            <div className="ticket-mini-item">
              <span className="ticket-id">#1245</span>
              <span>Pomoc techniczna</span>
              <span className="ticket-status claimed">Przypisany</span>
            </div>
            <div className="ticket-mini-item">
              <span className="ticket-id">#1244</span>
              <span>Zgloszenie uzytkownika</span>
              <span className="ticket-status open">Otwarty</span>
            </div>
            <div className="ticket-mini-item">
              <span className="ticket-id">#1243</span>
              <span>Prosba o range</span>
              <span className="ticket-status waiting">Oczekujacy</span>
            </div>
          </div>
          <div className="dash-metrics">
            <div className="dash-metric">
              <div className="dash-metric-label">Otwarte tickety</div>
              <div className="dash-metric-value">47 <TrendUp /> 12%</div>
            </div>
            <div className="dash-metric">
              <div className="dash-metric-label">Rozwiazane (24h)</div>
              <div className="dash-metric-value">128 <TrendUp /> 8%</div>
            </div>
            <div className="dash-metric">
              <div className="dash-metric-label">Sredni czas odpowiedzi</div>
              <div className="dash-metric-value">45s <span className="trend-neutral">&mdash;</span></div>
            </div>
            <div className="dash-metric">
              <div className="dash-metric-label">Serwery</div>
              <div className="dash-metric-value">500+ <ExternalLink /></div>
            </div>
          </div>
        </div>

        <div className="float-badge badge-top">
          <span className="float-badge-icon"><Check /></span>
          <div><strong>Gotowy w 30 sekund</strong><small>Dodaj i skonfiguruj</small></div>
        </div>
        <div className="float-badge badge-bottom green">
          <span className="float-badge-icon"><Heart /></span>
          <div><strong>Polski support</strong><small>Odpowiedz w kilka minut</small></div>
        </div>
      </div>
    </section>
  );
}