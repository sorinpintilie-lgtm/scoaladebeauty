'use client';

import { useMemo, useState } from 'react';
import type { Resource } from '@/data/resources';

type ResourcesHubProps = {
  resources: Resource[];
};

export default function ResourcesHub({ resources }: ResourcesHubProps) {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<'all' | 'entry' | 'pro'>('all');
  const [activeId, setActiveId] = useState<string | null>(resources[0]?.id ?? null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      const byLevel = level === 'all' || r.level === level;
      const byQuery = q.length === 0 || `${r.title} ${r.summary} ${r.items.join(' ')}`.toLowerCase().includes(q);
      return byLevel && byQuery;
    });
  }, [resources, query, level]);

  const activeResource = filtered.find((r) => r.id === activeId) ?? filtered[0] ?? null;

  const completed = useMemo(() => {
    if (!activeResource) return 0;
    return activeResource.items.filter((item) => checked[`${activeResource.id}:${item}`]).length;
  }, [activeResource, checked]);

  return (
    <div className="mt-6 md:mt-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-4 md:gap-6">
      <aside className="card p-4 md:p-5 h-fit">
        <h2 className="font-serif text-2xl">Bibliotecă resurse</h2>
        <div className="mt-3 md:mt-4 space-y-2 md:space-y-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Caută resurse, protocoale, checklists..."
            className="w-full border border-subtle rounded-xl px-4 py-3 bg-transparent"
          />
          <div className="flex flex-wrap gap-2">
            <button className={`btn-secondary !px-4 !py-2 ${level === 'all' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setLevel('all')}>Toate</button>
            <button className={`btn-secondary !px-4 !py-2 ${level === 'entry' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setLevel('entry')}>Entry</button>
            <button className={`btn-secondary !px-4 !py-2 ${level === 'pro' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setLevel('pro')}>Pro</button>
          </div>
        </div>

        <div className="mt-4 md:mt-5 space-y-2 md:space-y-3 max-h-[460px] overflow-y-auto pr-1">
          {filtered.map((resource) => (
            <button
              key={resource.id}
                className={`w-full text-left border border-subtle rounded-xl p-3 md:p-4 transition ${activeResource?.id === resource.id ? 'bg-card shadow-sm' : ''}`}
              onClick={() => setActiveId(resource.id)}
            >
              <p className="text-xs text-muted">{resource.level.toUpperCase()} · Update {resource.updatedAt}</p>
              <p className="font-semibold mt-1">{resource.title}</p>
              <p className="text-muted text-sm mt-1">{resource.summary}</p>
            </button>
          ))}

          {filtered.length === 0 ? <p className="text-muted text-sm">Nu există rezultate pentru filtrul curent.</p> : null}
        </div>
      </aside>

      <section className="card p-4 md:p-6">
        {activeResource ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="pill">{activeResource.level.toUpperCase()}</span>
                <h3 className="font-serif text-3xl mt-3">{activeResource.title}</h3>
                <p className="text-muted mt-2">{activeResource.summary}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted">Progres</p>
                <p className="font-semibold">{completed}/{activeResource.items.length}</p>
              </div>
            </div>

            <div className="mt-5 h-3 rounded-full bg-black/10 overflow-hidden">
              <div
                className="h-full bg-[var(--accent)]"
                style={{ width: `${Math.round((completed / activeResource.items.length) * 100)}%` }}
              />
            </div>

            <div className="mt-6 space-y-3">
              {activeResource.items.map((item) => {
                const key = `${activeResource.id}:${item}`;
                return (
                  <label key={key} className="flex items-center gap-3 border border-subtle rounded-xl p-3">
                    <input
                      type="checkbox"
                      checked={Boolean(checked[key])}
                      onChange={(e) => setChecked((prev) => ({ ...prev, [key]: e.target.checked }))}
                    />
                    <span className={checked[key] ? 'line-through text-muted' : ''}>{item}</span>
                  </label>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 md:gap-4">
              <article className="border border-subtle rounded-xl p-4">
                <p className="font-semibold">Notițe pentru echipă</p>
                <p className="text-sm text-muted mt-2">Folosește această resursă în onboarding-ul noilor colege și în auditul lunar intern.</p>
              </article>
              <article className="border border-subtle rounded-xl p-4">
                <p className="font-semibold">Aplicare în salon</p>
                <p className="text-sm text-muted mt-2">Parcurge checklist-ul înainte de tură pentru consistență și experiență premium la fiecare clientă.</p>
              </article>
            </div>
          </>
        ) : (
          <p className="text-muted">Selectează o resursă din stânga pentru detalii.</p>
        )}
      </section>
    </div>
  );
}
