'use client';

import { useMemo, useState } from 'react';

const tasks = [
  'Setează protocolul de igienă zilnic',
  'Definește oferta Entry / Pro',
  'Pregătește scriptul de recomandări produse',
  'Planifică 3 reel-uri educative pe săptămână',
  'Activează follow-up automat la 24h / 72h',
];

export default function DemoChecklistPlayground() {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const done = useMemo(() => Object.values(checked).filter(Boolean).length, [checked]);
  const progress = Math.round((done / tasks.length) * 100);

  return (
    <article className="card p-6 mt-8">
      <h2 className="font-serif text-2xl">Salon Launch Progress</h2>
      <p className="text-muted mt-2">Bifezi task-uri, iar progresul se actualizează live.</p>

      <div className="mt-4 h-3 rounded-full bg-black/10 overflow-hidden">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-sm text-muted mt-2">Progres: {done}/{tasks.length} ({progress}%)</p>

      <ul className="mt-5 space-y-2">
        {tasks.map((task, idx) => (
          <li key={task} className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={Boolean(checked[idx])}
              onChange={(e) => setChecked((prev) => ({ ...prev, [idx]: e.target.checked }))}
            />
            <span className={checked[idx] ? 'line-through text-muted' : ''}>{task}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
