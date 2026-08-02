'use client';

import { useState, useEffect, useRef } from 'react';

interface User {
  id: string;
  username: string;
  avatar: string | null;
}

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  user: User | null;
  setUser: (u: User | null) => void;
  scrollToSection: (id: string) => void;
}

export default function Header({ menuOpen, setMenuOpen, user, setUser, scrollToSection }: HeaderProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const avatarUrl = user?.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=64`
    : null;

  const inviteUrl = `https://discord.com/api/oauth2/authorize?client_id=1529598118943916164&permissions=8&scope=bot&guild_id=1530100847441350748`;

  const ExternalLink = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
  );

  const LogOut = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
  );

  const Plus = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
  );

  const LogIn = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
  );

  return (
    <header className="site-header">
      <a href="#top" className="brand" onClick={() => scrollToSection('top')}>
        <span className="brand-text">PhantomBot</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav className={`main-nav${menuOpen ? ' is-open' : ''}`}>
        <a href="#features" onClick={() => scrollToSection('features')}>Funkcje</a>
        <a href="#creator" onClick={() => scrollToSection('creator')}>O twórcy</a>
        <a href="#pricing" onClick={() => scrollToSection('pricing')}>Cennik</a>
        <a href="#faq" onClick={() => scrollToSection('faq')}>FAQ</a>
        {user ? (
          <div className="user-menu-wrap" ref={userMenuRef}>
            <button className="user-avatar-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
              {avatarUrl ? (
                <img src={avatarUrl} alt="" className="user-avatar-img" />
              ) : (
                <span className="user-avatar-fallback">{user.username.charAt(0).toUpperCase()}</span>
              )}
              <span className="user-avatar-name">{user.username}</span>
            </button>
            {userMenuOpen && (
              <div className="user-dropdown">
                <a className="user-dropdown-item" href={inviteUrl} target="_blank" rel="noopener noreferrer">
                  <Plus /> Dodaj bota na serwer
                </a>
                <a className="user-dropdown-item" href="/api/auth/logout">
                  <LogOut /> Wyloguj sie
                </a>
              </div>
            )}
          </div>
        ) : (
          <a className="nav-cta" href="/api/auth/login">
            Zaloguj sie przez Discord <LogIn />
          </a>
        )}
      </nav>
    </header>
  );
}