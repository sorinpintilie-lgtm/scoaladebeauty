'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getUser, loginDemo, logout } from '@/lib/auth';

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [user, setUser] = useState(getUser());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('darkMode');
    const pref = stored === null ? true : stored === 'true';
    setDark(pref);
    document.documentElement.classList.toggle('dark', pref);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 12) {
        setVisible(true);
      } else if (currentY > lastY + 6) {
        setVisible(false);
      } else if (currentY < lastY - 6) {
        setVisible(true);
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) setVisible(true);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('darkMode', String(next));
    document.documentElement.classList.toggle('dark', next);
  };

  const links = [
    { href: '/abonamente', label: 'Abonamente' },
    { href: '/academy', label: 'Cursuri' },
    { href: '/resurse', label: 'Resurse' },
    { href: '/shop', label: 'Produse' },
    { href: '/despre', label: 'Despre' },
  ];

  return (
    <>
    <header className={`border-b border-subtle bg-card/90 backdrop-blur fixed inset-x-0 z-[150] transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}`} style={{ top: 'calc(var(--promo-bar-height) + env(safe-area-inset-top))' }}>
      <div className="container-main h-[72px] md:h-24 flex items-center justify-between gap-3 md:gap-4">
        <Link href="/" className="flex items-center gap-2 md:gap-3 min-w-0" onClick={() => setMobileOpen(false)}>
          <img
            src="/logo_v1_scoala_de_beauty.png"
            alt="Școala de Beauty logo"
            className="h-[56px] md:h-[84px] w-auto object-contain"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-5 text-sm text-muted">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="btn-secondary !px-3 !py-2" onClick={toggleTheme} aria-label="Schimbă tema">
            {dark ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M21 14.2A9 9 0 1 1 9.8 3 7.5 7.5 0 1 0 21 14.2Z" />
              </svg>
            )}
          </button>
          {user.name ? null : (
            <button className="btn-primary !px-3 !py-2 hidden sm:inline-flex" onClick={() => { loginDemo(); setUser(getUser()); }}>Intră în cont</button>
          )}
          <button
            type="button"
            className="md:hidden btn-secondary !px-3 !py-2"
            aria-expanded={mobileOpen}
            aria-label="Deschide meniul"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

    </header>
    <div style={{ height: '72px' }} className="md:h-24" />

    <div className={`md:hidden fixed inset-0 z-[190] transition-opacity duration-300 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <button
        className="absolute inset-0 bg-black/55"
        aria-label="Închide meniul"
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`absolute top-0 right-0 h-full w-[86%] max-w-[360px] bg-card border-l border-subtle p-4 overflow-y-auto shadow-2xl transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="grid grid-cols-1 gap-2 text-sm mt-16">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-2 bg-[color-mix(in_oklab,var(--card)_95%,transparent)]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user.name ? (
            <button className="btn-secondary !px-3 !py-2 mt-2" onClick={() => { logout(); setUser(getUser()); setMobileOpen(false); }}>Ieșire din cont</button>
          ) : (
            <button className="btn-primary !px-3 !py-2 mt-2" onClick={() => { loginDemo(); setUser(getUser()); setMobileOpen(false); }}>Intră în cont</button>
          )}
        </div>
      </aside>
    </div>
    </>
  );
}

