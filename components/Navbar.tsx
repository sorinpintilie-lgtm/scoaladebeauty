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
    const pref = localStorage.getItem('darkMode') === 'true';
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

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('darkMode', String(next));
    document.documentElement.classList.toggle('dark', next);
  };

  const links = [
    { href: '/abonamente', label: 'Abonamente' },
    { href: '/academy', label: 'Academy' },
    { href: '/resurse', label: 'Resurse' },
    { href: '/shop', label: 'Shop' },
    { href: '/despre', label: 'Despre' },
  ];

  return (
    <header className={`border-b border-subtle bg-card/90 backdrop-blur sticky top-0 z-50 transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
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
          <button className="btn-secondary !px-3 !py-2" onClick={toggleTheme} aria-label="Schimbă tema">{dark ? '☀️' : '🌙'}</button>
          {user.name ? (
            <button className="btn-secondary !px-3 !py-2 hidden sm:inline-flex" onClick={() => { logout(); setUser(getUser()); }}>Ieșire din cont</button>
          ) : (
            <button className="btn-primary !px-3 !py-2 hidden sm:inline-flex" onClick={() => { loginDemo(); setUser(getUser()); }}>Intră în cont</button>
          )}
          <button
            type="button"
            className="md:hidden btn-secondary !px-3 !py-2"
            aria-expanded={mobileOpen}
            aria-label="Deschide meniul"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-subtle bg-card/95 backdrop-blur">
          <div className="container-main py-3 grid grid-cols-2 gap-2 text-sm">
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
              <button className="btn-secondary !px-3 !py-2 col-span-2" onClick={() => { logout(); setUser(getUser()); setMobileOpen(false); }}>Ieșire din cont</button>
            ) : (
              <button className="btn-primary !px-3 !py-2 col-span-2" onClick={() => { loginDemo(); setUser(getUser()); setMobileOpen(false); }}>Intră în cont</button>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}

