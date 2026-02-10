'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { getUser, isLessonUnlocked, unlockLesson } from '@/lib/auth';

type LessonAccessGateProps = {
  lessonSlug: string;
  lessonLevel: 'entry' | 'pro';
  lessonTitle: string;
  children: React.ReactNode;
};

export default function LessonAccessGate({ lessonSlug, lessonLevel, lessonTitle, children }: LessonAccessGateProps) {
  const [refreshTick, setRefreshTick] = useState(0);

  const locked = useMemo(() => {
    const plan = getUser().plan;
    if (isLessonUnlocked(lessonSlug)) return false;
    if (plan === 'pro') return false;
    if (plan === 'entry' && lessonLevel === 'entry') return false;
    return true;
  }, [lessonLevel, lessonSlug, refreshTick]);

  if (!locked) return <>{children}</>;

  const microPrice = lessonLevel === 'pro' ? 79 : 39;

  return (
    <>
      <div>
        <span className="pill">{lessonLevel.toUpperCase()}</span>
        <h1 className="font-serif text-4xl mt-4">{lessonTitle}</h1>
        <p className="text-muted mt-3 max-w-3xl">
          Vezi preview-ul lecției. Conținutul complet (video și materialele detaliate) este disponibil prin abonament sau
          deblocare individuală.
        </p>

        <div className="card p-6 mt-8 max-w-3xl relative overflow-hidden">
          <div className="space-y-2 text-muted">
            <p>• Introducere protocol</p>
            <p>• Checklist aplicare</p>
            <p>• Erori frecvente și corecții</p>
            <p>• Produse recomandate</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--card)] to-transparent" />
        </div>
      </div>

      <article className="card p-6 mt-8">
        <h2 className="font-serif text-2xl">Deblochează lecția completă</h2>
        <p className="text-muted mt-2">Alege abonament sau acces individual pentru această lecție.</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/abonamente" className="btn-primary">Vezi abonamente</Link>
          <button
            className="btn-secondary"
            onClick={() => {
              unlockLesson(lessonSlug);
              setRefreshTick((x) => x + 1);
            }}
          >
            Deblochează doar această lecție · {microPrice} lei
          </button>
        </div>
      </article>
    </>
  );
}
