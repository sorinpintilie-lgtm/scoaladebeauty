'use client';

import { getUser, logout } from '@/lib/auth';
import { useState } from 'react';

export default function AccountPage() {
  const [user, setUser] = useState(getUser());
  return (
    <section className="section-main">
      <div className="container-main max-w-3xl">
        <h1 className="font-serif text-4xl">Contul meu</h1>
        <div className="card p-6 mt-6">
          <p>Nume: {user.name}</p>
          <p className="mt-2">Plan: {user.plan.toUpperCase()}</p>
          <button className="btn-secondary mt-4" onClick={() => { logout(); setUser(getUser()); }}>Deconectare</button>
        </div>
      </div>
    </section>
  );
}

