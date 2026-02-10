'use client';

import { useState } from 'react';
import { getUser, setPlan } from '@/lib/auth';

export default function AbonamentePage() {
  const [user, setUser] = useState(getUser());
  const planLabel = user.plan === 'free' ? 'Free' : user.plan === 'entry' ? 'Entry' : 'Pro';

  return (
    <section className="section-main">
      <div className="container-main">
        <h1 className="font-serif text-4xl text-center">Alege abonamentul potrivit pentru salonul tău.</h1>
        <p className="text-muted text-center mt-3">Acces la cursuri video premium, protocoale clare și resurse practice pentru cosmeticieni.</p>

        <div className="mt-6 card p-4 md:p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 text-sm">
            <article className="rounded-xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] px-3 md:px-4 py-3 col-span-2 md:col-span-1">
              <p className="font-semibold">Facturare simplă</p>
              <p className="text-muted mt-1">Se emite factură automat. Planul se poate schimba în orice moment.</p>
            </article>
            <article className="rounded-xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] px-4 py-3">
              <p className="font-semibold">Acces instant</p>
              <p className="text-muted mt-1">Lecțiile și resursele se activează imediat după selectarea planului.</p>
            </article>
            <article className="rounded-xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] px-4 py-3">
              <p className="font-semibold">Control total</p>
              <p className="text-muted mt-1">Se poate reveni la Free sau trece la Pro în funcție de ritmul de lucru.</p>
            </article>
          </div>
        </div>

        <div className="card p-4 md:p-5 mt-8">
          <p className="text-sm text-muted">Abonament activ</p>
          <p className="font-serif text-2xl mt-1">Planul {planLabel} este activ</p>
          <p className="text-sm text-muted mt-1">Accesul disponibil în platformă se actualizează imediat, în funcție de plan.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 mt-8">
          <article className="card p-4 md:p-6 flex flex-col col-span-2 md:col-span-1">
            <span className="pill">Acces de bază</span>
            <h2 className="font-serif text-2xl">Free</h2>
            <p className="text-muted mt-2">0 lei/lună</p>
            <ul className="mt-4 text-muted space-y-2 text-sm">
              <li>• Acces la preview-uri de lecții</li>
              <li>• Conținut limitat din resurse</li>
              <li>• Fără acces la modulele complete</li>
              <li>• Exemple orientative pentru structurarea unei consultații</li>
              <li>• Potrivit pentru explorarea platformei înainte de upgrade</li>
            </ul>
            <button onClick={() => { setPlan('free'); setUser(getUser()); }} className="btn-secondary mt-auto self-center">Activează Free</button>
          </article>
          <article className="card p-4 md:p-6 flex flex-col">
            <span className="pill">Pentru început</span>
            <h2 className="font-serif text-2xl">Entry</h2>
            <p className="text-muted mt-2">99 lei/lună</p>
            <ul className="mt-4 text-muted space-y-2 text-sm">
              <li>• Acces la lecții fundamentale</li>
              <li>• Preview + protocoale de bază</li>
              <li>• Checklists operaționale pentru salon</li>
              <li>• Planuri de lucru pentru primele ședințe cu clienta</li>
              <li>• Recomandări clare pentru îngrijirea la domiciliu</li>
            </ul>
            <button onClick={() => { setPlan('entry'); setUser(getUser()); }} className="btn-primary mt-auto self-center">Activează Entry</button>
          </article>
          <article className="card p-4 md:p-6 flex flex-col">
            <span className="pill">Recomandat</span>
            <h2 className="font-serif text-2xl">Pro</h2>
            <p className="text-muted mt-2">199 lei/lună</p>
            <ul className="mt-4 text-muted space-y-2 text-sm">
              <li>• Tot din Entry + training avansat</li>
              <li>• Cazuri dificile, ten reactiv, pori mari</li>
              <li>• Recomandări de produse complementare pentru fiecare protocol</li>
              <li>• Strategii de fidelizare și optimizare a serviciilor în salon</li>
              <li>• Actualizări periodice cu tehnici și abordări profesionale noi</li>
            </ul>
            <button onClick={() => { setPlan('pro'); setUser(getUser()); }} className="btn-primary mt-auto self-center">Activează Pro</button>
          </article>
        </div>

        <section className="card p-6 mt-8">
          <h2 className="font-serif text-2xl">Comparație rapidă</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="text-left text-muted border-b border-subtle">
                  <th className="py-2 pr-3">Funcționalitate</th>
                  <th className="py-2 px-3">Free</th>
                  <th className="py-2 px-3">Entry</th>
                  <th className="py-2 pl-3">Pro</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-subtle">
                  <td className="py-3 pr-3">Preview lecții</td>
                  <td className="py-3 px-3">Da</td>
                  <td className="py-3 px-3">Da</td>
                  <td className="py-3 pl-3">Da</td>
                </tr>
                <tr className="border-b border-subtle">
                  <td className="py-3 pr-3">Lecții complete</td>
                  <td className="py-3 px-3">Nu</td>
                  <td className="py-3 px-3">Nivel de bază</td>
                  <td className="py-3 pl-3">Toate modulele</td>
                </tr>
                <tr className="border-b border-subtle">
                  <td className="py-3 pr-3">Checklisturi operaționale</td>
                  <td className="py-3 px-3">Limitat</td>
                  <td className="py-3 px-3">Da</td>
                  <td className="py-3 pl-3">Da</td>
                </tr>
                <tr>
                  <td className="py-3 pr-3">Cazuri avansate</td>
                  <td className="py-3 px-3">Nu</td>
                  <td className="py-3 px-3">Nu</td>
                  <td className="py-3 pl-3">Da</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="card p-6 mt-8">
          <h3 className="font-serif text-2xl">Întrebări frecvente</h3>
          <div className="mt-4 space-y-3 text-sm">
            <article className="rounded-xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-4">
              <p className="font-semibold">Planul se poate schimba oricând?</p>
              <p className="text-muted mt-1">Da. Se poate trece între Free, Entry și Pro în funcție de nevoile salonului.</p>
            </article>
            <article className="rounded-xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-4">
              <p className="font-semibold">Ce plan este potrivit pentru început?</p>
              <p className="text-muted mt-1">Entry este recomandat pentru consolidarea protocoalelor de bază și lucru organizat.</p>
            </article>
            <article className="rounded-xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-4">
              <p className="font-semibold">Când este util planul Pro?</p>
              <p className="text-muted mt-1">Pro este util când există nevoie de module avansate, cazuri dificile și perfecționare continuă.</p>
            </article>
          </div>
        </section>
      </div>
    </section>
  );
}

