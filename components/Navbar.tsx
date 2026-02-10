'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getUser, loginDemo, logout } from '@/lib/auth';

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    const pref = localStorage.getItem('darkMode') === 'true';
    setDark(pref);
    document.documentElement.classList.toggle('dark', pref);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('darkMode', String(next));
    document.documentElement.classList.toggle('dark', next);
  };

  return (
    <header className="border-b border-subtle bg-card/90 backdrop-blur sticky top-0 z-40">
      <div className="container-main h-24 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <img
            src="/logo_v1_scoala_de_beauty.png"
            alt="Școala de Beauty logo"
            className="h-[84px] w-auto object-contain"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-5 text-sm text-muted">
          <Link href="/abonamente">Abonamente</Link>
          <Link href="/academy">Academy</Link>
          <Link href="/resurse">Resurse</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/despre">Despre</Link>
        </nav>
        <div className="flex items-center gap-2">
          <button className="btn-secondary !px-3 !py-2" onClick={toggleTheme}>{dark ? '☀️' : '🌙'}</button>
          {user.name ? (
            <button className="btn-secondary !px-3 !py-2" onClick={() => { logout(); setUser(getUser()); }}>Ieșire din cont</button>
          ) : (
            <button className="btn-primary !px-3 !py-2" onClick={() => { loginDemo(); setUser(getUser()); }}>Intră în cont</button>
          )}
        </div>
      </div>
    </header>
  );
}

