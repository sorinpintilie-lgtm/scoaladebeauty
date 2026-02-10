'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Lesson } from '@/data/lessons';
import { getUser } from '@/lib/auth';

type AcademyCatalogProps = {
  lessons: Lesson[];
};

export default function AcademyCatalog({ lessons }: AcademyCatalogProps) {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<'all' | 'entry' | 'pro'>('all');
  const [plan, setPlan] = useState<'free' | 'entry' | 'pro'>('free');

  useEffect(() => {
    setPlan(getUser().plan);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lessons.filter((lesson) => {
      const matchesLevel = level === 'all' || lesson.level === level;
      const haystack = `${lesson.title} ${lesson.description} ${lesson.category}`.toLowerCase();
      const matchesQuery = q.length === 0 || haystack.includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [lessons, query, level]);

  return (
    <>
      <div className="card p-3 md:p-5 mt-6 md:mt-8">
        <div className="grid md:grid-cols-[1fr_auto] gap-2 md:gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Caută lecții: pori, mască, layering, ten reactiv..."
            className="w-full border border-subtle rounded-xl px-4 py-3 bg-transparent"
          />
          <div className="flex flex-wrap gap-2">
            <button className={`btn-secondary !px-4 !py-2 ${level === 'all' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setLevel('all')}>Toate</button>
            <button className={`btn-secondary !px-4 !py-2 ${level === 'entry' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setLevel('entry')}>Bază</button>
            <button className={`btn-secondary !px-4 !py-2 ${level === 'pro' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setLevel('pro')}>Pro</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 mt-6 md:mt-8">
        {filtered.map((lesson) => (
          (() => {
            const locked = plan === 'free' || (plan === 'entry' && lesson.level === 'pro');

            return (
              <Link key={lesson.id} href={`/academy/${lesson.slug}`} className="card p-3 md:p-5 block hover:shadow-xl transition-shadow relative overflow-hidden">
            <div className="flex items-center justify-between gap-3">
              <span className="pill">{lesson.level.toUpperCase()}</span>
              <span className="text-xs text-muted">{Math.round(lesson.durationSec / 60)} min</span>
            </div>

            <h3 className="mt-2 md:mt-3 text-base md:text-xl font-semibold leading-snug">{lesson.title}</h3>
            <p className="text-muted mt-2">{lesson.category}</p>

            <div className="mt-3 border border-subtle rounded-xl p-3 md:p-4 bg-card relative h-24 md:h-32 overflow-hidden">
              <p className="text-xs md:text-sm text-muted leading-5 md:leading-6">
                {lesson.description} Protocolul include pași clari, ordine de aplicare, observații pentru cazuri dificile și
                recomandări de produse complementare pentru rezultate constante în salon.
              </p>
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--card)] to-transparent" />
            </div>

            {locked ? (
              <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--background)_85%,black_15%)] via-transparent to-transparent flex items-end">
                <div className="w-full p-4 border-t border-subtle bg-[color-mix(in_oklab,var(--card)_78%,black_22%)]">
                  <p className="text-sm font-semibold">Conținut disponibil în abonament</p>
                  <p className="text-xs text-muted mt-1">Este disponibilă doar previzualizarea. Lecția completă este disponibilă din Abonamente.</p>
                </div>
              </div>
            ) : null}

            <div className="mt-2 md:mt-3 flex items-center justify-between text-xs md:text-sm">
              <span className="text-muted">{locked ? 'Preview disponibil' : 'Acces complet activ'}</span>
              <span className="font-semibold">Accesează</span>
            </div>
              </Link>
            );
          })()
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-6 mt-8 text-center text-muted">Nu există lecții pentru filtrele selectate.</div>
      ) : null}
    </>
  );
}
