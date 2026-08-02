'use client';

import { useState, useEffect, useRef } from 'react';

interface User { id: string; username: string; avatar: string | null; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [billing, setBilling] = useState('monthly');
  const [user, setUser] = useState<User | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const inviteUrl = 'https://discord.com/api/oauth2/authorize?client_id=1529598118943916164&permissions=8&scope=bot&guild_id=1530100847441350748';

  const plans = [
    { name: 'Darmowy', desc: 'Dla malych spolecznosci. W 100% za darmo!', monthly: 0.00, yearly: 0.00, accent: 'featured', features: ['Do 150 ticketow/mies.', '3 kategorie ticketow', 'Podstawowe role', 'Wsparcie Discord'] },
    { name: 'Premium', desc: 'Dla rozwijajacych sie serwerow.', monthly: 14.99, yearly: 11.99, accent: '', features: ['Nielimitowane tickety', '7 kategorii ticketow', 'Zaawansowane role', 'Priorytetowe wsparcie', 'Statystyki i logi', 'Przydatne integracje z PhantomBot MC API'] },
    { name: 'Enterprise', desc: 'Dla duzych spolecznosci.', monthly: 24.99, yearly: 19.99, accent: '', features: ['Wszystko z Premium', 'Nielimitowane kategorie', 'Wlasna kolorystyka', 'API dostep', 'SLA 99.9%'] },
  ];

  useEffect(() => {
    fetch('/api/auth/session')
      .then(r => r.json())
      .then(d => { if (d.user) setUser(d.user); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  useEffect(() => {
    if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = (e.currentTarget as HTMLFormElement).querySelector('input') as HTMLInputElement;
    if (!input?.value.trim()) return;
    const output = terminalRef.current;
    if (!output) return;
    const time = new Date().toLocaleTimeString('pl-PL', { hour12: false });
    const cmd = input.value.replace(/[<>]/g, '');
    output.insertAdjacentHTML('beforeend', '<div class="term-line"><span class="term-time">[' + time + ']</span> <span class="term-prompt">root@phantombot:~#</span> ' + cmd + '</div>');
    setTimeout(() => {
      let resp = '';
      const lo = cmd.toLowerCase();
      if (lo === 'help') resp = '<div class="term-line"><span class="term-time">[' + time + ']</span> <span class="term-info">Dostepne komendy: help, status, tickety, info</span></div>';
      else if (lo === 'status') resp = '<div class="term-line"><span class="term-time">[' + time + ']</span> <span class="term-success">PhantomBot ONLINE | Uptime: 12d 7h | Tickety: 47 otwartych</span></div>';
      else if (lo === 'tickety') resp = '<div class="term-line"><span class="term-time">[' + time + ']</span> System ticketow aktywny. Uzyj /ticket aby otworzyc nowy.</div>';
      else if (lo === 'info') resp = '<div class="term-line"><span class="term-time">[' + time + ']</span> PhantomBot v2.1.0 - Stworzony przez <span class="term-success">Jakub Owca</span></div>';
      else resp = '<div class="term-line"><span class="term-time">[' + time + ']</span> Nieznana komenda. Wpisz <span class="term-info">help</span>.</div>';
      output.insertAdjacentHTML('beforeend', resp);
      output.scrollTop = output.scrollHeight;
    }, 200);
    input.value = '';
    output.scrollTop = output.scrollHeight;
  };

  const avatarUrl = user?.avatar ? 'https://cdn.discordapp.com/avatars/' + user.id + '/' + user.avatar + '.png?size=64' : null;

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

  const LogOut = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
  );

  const Diamond = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
  );

  const FeatureArrow = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  );

  return (
    <>
      <header className="site-header">
        <a href="#top" className="brand" onClick={() => scrollToSection('top')}>
          <span className="brand-text">Phantom<span className="brand-accent">Bot</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <nav className={'main-nav' + (menuOpen ? ' is-open' : '')}>
          <a href="#features" onClick={() => scrollToSection('features')}>Funkcje</a>
          <a href="#creator" onClick={() => scrollToSection('creator')}>O tworcy</a>
          <a href="#pricing" onClick={() => scrollToSection('pricing')}>Cennik</a>
          <a href="#faq" onClick={() => scrollToSection('faq')}>FAQ</a>
          {user ? (
            <div className="user-menu-wrap" ref={userMenuRef}>
              <button className="user-avatar-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                {avatarUrl ? <img src={avatarUrl} alt="" className="user-avatar-img" /> : <span className="user-avatar-fallback">{user.username.charAt(0).toUpperCase()}</span>}
                <span className="user-avatar-name">{user.username}</span>
              </button>
              {userMenuOpen && (
                <div className="user-dropdown">
                  <a className="user-dropdown-item" href={inviteUrl} target="_blank" rel="noopener noreferrer"><span>+</span> Dodaj bota na serwer</a>
                  <a className="user-dropdown-item" href="/api/auth/logout"><LogOut /> Wyloguj sie</a>
                </div>
              )}
            </div>
          ) : (
            <a className="nav-cta" href="/api/auth/login">Zaloguj sie przez Discord <ExternalLink /></a>
          )}
        </nav>
      </header>

      <main id="top">
        <section className="hero reveal">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"></span> Bot Discord w 100% po polsku</p>
            <h1>Tickety, ktore <em>dzialaja</em>.<br />Zero komplikacji.</h1>
            <p className="hero-text">PhantomBot to nowoczesny system ticketow (Tickety) dla Twojego serwera Discord. Stworzony w Polsce przez nastoletniego developera - prosty, szybki i z prawdziwym wsparciem.</p>
            <div className="hero-actions">
              {user ? (
                <a className="button button-primary" href={inviteUrl} target="_blank" rel="noopener noreferrer">Dodaj bota na serwer <ArrowRight /></a>
              ) : (
                <a className="button button-primary" href="/api/auth/login">Zaloguj sie przez Discord <ArrowRight /></a>
              )}
              <a className="text-link" href="#features" onClick={() => scrollToSection('features')}>Zobacz funkcje <ExternalLink /></a>
            </div>
            <div className="trust-row">
              <div className="avatar-stack" aria-hidden="true"><span>JW</span><span>+</span></div>
              <p><strong>Stworzone w Polsce</strong> przez Jakuba Owca<br />Ponad 10 aktywnych serwerow</p>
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
                <span className="server-icon-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></span>
                <div><small>STATUS BOTA</small><strong>PhantomBot - Tickety</strong></div>
                <span className="online-badge">Online</span>
              </div>
              <div className="ticket-mini-list">
                <div className="ticket-mini-item"><span className="ticket-id">#1245</span><span>Pomoc techniczna</span><span className="ticket-status claimed">Przypisany</span></div>
                <div className="ticket-mini-item"><span className="ticket-id">#1244</span><span>Zgloszenie uzytkownika</span><span className="ticket-status open">Otwarty</span></div>
                <div className="ticket-mini-item"><span className="ticket-id">#1243</span><span>Prosba o range</span><span className="ticket-status waiting">Oczekujacy</span></div>
              </div>
              <div className="dash-metrics">
                <div className="dash-metric"><div className="dash-metric-label">Otwarte tickety</div><div className="dash-metric-value">47 <TrendUp /> 12%</div></div>
                <div className="dash-metric"><div className="dash-metric-label">Rozwiazane (24h)</div><div className="dash-metric-value">128 <TrendUp /> 8%</div></div>
                <div className="dash-metric"><div className="dash-metric-label">Sredni czas odpowiedzi</div><div className="dash-metric-value">45s <span className="trend-neutral">-</span></div></div>
                <div className="dash-metric"><div className="dash-metric-label">Serwery</div><div className="dash-metric-value">10+ <ExternalLink /></div></div>
              </div>
            </div>
            <div className="float-badge badge-top"><span className="float-badge-icon"><Check /></span><div><strong>Gotowy w 30 sekund</strong><small>Dodaj i skonfiguruj</small></div></div>
            <div className="float-badge badge-bottom green"><span className="float-badge-icon"><Heart /></span><div><strong>Polski support</strong><small>Odpowiedz w kilka minut</small></div></div>
          </div>
        </section>

        <section className="logo-strip" aria-label="Zaufali nam">
          <span>ZNAJDZIESZ MNIE NA STRONIE</span>
          <strong>DiscorDzik<span>.pl</span></strong>
          <strong>Top<span>.gg</span></strong>
          <strong>Discord<span>.com</span></strong>
          <strong>Bots<span>.gg</span></strong>
        </section>

        <section className="section" id="features">
          <div className="content-grid">
            <div className="section-heading reveal">
              <p className="eyebrow">Jedna integracja. Wiele mozliwosci.</p>
              <h2>Wszystko, czego potrzebuje<br />Twoj serwer <em>Discord</em>.</h2>
            </div>
            <div className="feature-grid reveal reveal-delay">
              <article className="feature-card feature-large">
                <span className="feature-icon"><FeatureArrow /></span>
                <h3>System Tickety - zaawansowany</h3>
                <p>W pelni konfigurowalny system ticketow z kategoriami, priorytetami, przypisywaniem do pracownikow i historia rozmow. Dziala od razu po dodaniu.</p>
                <a href="#pricing" onClick={() => scrollToSection('pricing')}>Zobacz funkcje <ArrowRight /></a>
                <div className="mini-metric"><strong>45s</strong><span>sredni czas odpowiedzi</span></div>
              </article>
              <article className="feature-card">
                <span className="feature-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg></span>
                <h3>Konfiguracja przez panel</h3>
                <p>Skonfiguruj wszystko bez komend - intuicyjny panel webowy z podgladem na zywo.</p>
                <div className="feature-line"><span>Kategorie</span><strong>Nielimitowane</strong></div>
              </article>
              <article className="feature-card">
                <span className="feature-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></span>
                <h3>Polski support na miejscu</h3>
                <p>Tworca bota jest aktywny na Discordzie. Odpowiada na pytania, pomaga w konfiguracji i zbiera opinie.</p>
                <div className="feature-line"><span>Srednia odpowiedz</span><strong>{'<'} 5 min</strong></div>
              </article>
            </div>
          </div>
        </section>

        <section id="creator" className="creator-section reveal">
          <div>
            <p className="eyebrow">Poznaj tworce</p>
            <h2>Polski nastolatek,<br />ktory tworzy <em>z pasji</em>.</h2>
            <p className="hero-text">Jakub Owca - 14-letni developer z Polski, ktory od 3 lat tworzy narzedzia dla spolecznosci Discord. PhantomBot to jego najwiekszy projekt, rozwijany z mysla o prostocie i niezawodnosci.</p>
          </div>
          <div className="creator-card">
            <span className="feature-icon"><Heart /></span>
            <h3>Jakub Owca</h3>
            <p>Zaczynalem od prostych botow dla znajomych. Dzis PhantomBot obsluguje ponad 10 serwerow i pomaga spolecznosciom zarzadzac zgloszeniami. Kazda funkcja jest konsultowana z uzytkownikami - bo to Wy wiecie najlepiej, czego potrzebujecie.</p>
            <span className="creator-tag">Nastoletni developer &middot; Polska &middot; 3 lata doswiadczenia</span>
          </div>
        </section>

        <section id="pricing">
          <div className="pricing-wrap">
            <div className="pricing-heading reveal">
              <div>
                <p className="eyebrow">Prosto i przejrzyscie</p>
                <h2>Plan dopasowany<br />do Twojej <em>spolecznosci</em>.</h2>
              </div>
              <div className="billing-control" role="group" aria-label="Okres rozliczenia">
                <button className={'billing-option ' + (billing === 'monthly' ? 'active' : '')} onClick={() => setBilling('monthly')}>Miesiecznie</button>
                <button className={'billing-option ' + (billing === 'yearly' ? 'active' : '')} onClick={() => setBilling('yearly')}>Rocznie <b>-20%</b></button>
              </div>
            </div>
            <div className="plans-grid reveal reveal-delay">
              {plans.map((plan, i) => (
                <article key={i} className={'plan-card ' + plan.accent}>
                  {plan.accent === 'featured' && <span className="popular-label">Najczesciej wybierany</span>}
                  <div className="plan-card-top"><h3>{plan.name}</h3><p>{plan.desc}</p></div>
                  <div className="price">
                    {plan.monthly === 0 ? <span>Darmowy</span> : <><span>{new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(billing === 'monthly' ? plan.monthly : plan.yearly)}</span> <small>zl / mies.</small></>}
                  </div>
                  <a className={'button ' + (plan.accent === 'featured' ? 'button-primary' : 'button-secondary')} href={inviteUrl} target="_blank" rel="noopener noreferrer">
                    {plan.monthly === 0 ? 'Zaczynam za darmo' : 'Wybieram ' + plan.name} <ArrowRight />
                  </a>
                  <ul>{plan.features.map((f, j) => <li key={j}><Check />{f}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="payment-terms-link reveal">
          <p>
            Kupujac subskrypcje akceptujesz <a href="/regulamin/platnosci">Regulamin platnosci</a>.
            Platnosci realizowane przez BLIK i PaySafeCard [PSC] na Discordzie.
          </p>
        </section>

        <section className="cta-banner reveal">
          <div>
            <p className="eyebrow">Twoj serwer. Twoje tickety.</p>
            <h2>Gotowy na prostsze<br /><em>zarzadzanie zgloszeniami?</em></h2>
          </div>
          {user ? (
            <a className="button-light" href={inviteUrl} target="_blank" rel="noopener noreferrer">Dodaj bota na serwer <ExternalLink /></a>
          ) : (
            <a className="button-light" href="/api/auth/login">Zaloguj sie przez Discord <ExternalLink /></a>
          )}
        </section>

        <section id="faq" className="faq-wrap reveal">
          <div className="section-heading">
            <p className="eyebrow">Masz pytania?</p>
            <h2>Najczesciej<br /><em>zadawane</em>.</h2>
          </div>
          <div className="faq-list">
            <details open>
              <summary>Jakie funkcje ma PhantomBot? <span>+</span></summary>
              <p>Na ten moment bot zawiera tylko jedną funkcje - Tickety.</p>
            </details>
            <details>
              <summary>Jak dodac PhantomBota na swoj serwer? <span>+</span></summary>
              <p>Kliknij przycisk, wybierz serwer Discord i autoryzuj bota. Caly proces zajmuje mniej niz 30 sekund.</p>
            </details>
            <details>
              <summary>Czy bot jest darmowy? <span>+</span></summary>
              <p>Tak! PhantomBot ma w pelni darmowy plan Podstawowy, ktory obejmuje do 150 ticketow miesiecznie i 3 kategorie.</p>
            </details>
            <details>
              <summary>Czy moge liczyc na pomoc po polsku? <span>+</span></summary>
              <p>Jak najbardziej! Tworca bota, Jakub, jest Polakiem i aktywnie odpowiada na Discordzie.</p>
            </details>
            <details>
              <summary>Czy PhantomBot bedzie rozwijany? <span>+</span></summary>
              <p>Tak! Spolecznosc ma realny wplyw na plan działania. Planujemy wiele nowych funkcji.</p>
            </details>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#top" onClick={() => scrollToSection('top')}>
          <span className="brand-text">Phantom<span className="brand-accent">Bot</span></span>
        </a>
        <p>Nowoczesny bot dla Twojego Discorda.</p>
        <div className="footer-links">
          <a href="#features" onClick={() => scrollToSection('features')}>Funkcje</a>
          <a href="#creator" onClick={() => scrollToSection('creator')}>O tworcy</a>
          <a href="#pricing" onClick={() => scrollToSection('pricing')}>Cennik</a>
          <a href="#faq" onClick={() => scrollToSection('faq')}>FAQ</a>
          <a href="https://discord.gg/phantombot" target="_blank" rel="noopener noreferrer">Discord</a>
        </div>
        <small>&copy; 2025-2026 PhantomBot.PL - Jakub Owca</small>
      </footer>
    </>
  );
}