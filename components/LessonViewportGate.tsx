'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getUser } from '@/lib/auth';

type LessonViewportGateProps = {
  level: 'entry' | 'pro';
  children: React.ReactNode;
};

export default function LessonViewportGate({ level, children }: LessonViewportGateProps) {
  const [locked, setLocked] = useState(true);

  useEffect(() => {
    const plan = getUser().plan;
    const isLocked = plan === 'free' || (plan === 'entry' && level === 'pro');
    setLocked(isLocked);
  }, [level]);

  if (!locked) return <>{children}</>;

  return (
    <div className="relative max-h-[50vh] overflow-hidden rounded-2xl">
      {children}
      <div className="absolute inset-x-0 top-1/2 bottom-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--background)_88%,black_12%)] via-[color-mix(in_oklab,var(--background)_68%,transparent)] to-transparent flex items-end">
        <div className="w-full p-5 border-t border-subtle bg-[color-mix(in_oklab,var(--card)_82%,black_18%)] pointer-events-auto">
          <p className="font-semibold">Preview disponibil</p>
          <p className="text-sm text-muted mt-1">Pentru a vedea lecția completă, activează un abonament Entry sau Pro.</p>
          <Link href="/abonamente" className="btn-primary inline-block mt-3">Vezi abonamente</Link>
        </div>
      </div>
    </div>
  );
}
