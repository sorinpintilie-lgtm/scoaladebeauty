'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Lesson } from '@/data/lessons';
import type { Product } from '@/data/products';
import { ProductCard } from '@/components/cards';
import VideoPreviewGate from '@/components/VideoPreviewGate';
import DemoLessonLab from '@/components/DemoLessonLab';
import { getUser, isLessonUnlocked, unlockLesson } from '@/lib/auth';
import Link from 'next/link';

type TimelineComment = {
  id: string;
  author: string;
  timeSec: number;
  text: string;
};

type LessonDetailClientProps = {
  lesson: Lesson;
  timelineComments: TimelineComment[];
  products: Product[];
};

export default function LessonDetailClient({ lesson, timelineComments, products }: LessonDetailClientProps) {
  const [tick, setTick] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [plan, setPlan] = useState<'free' | 'entry' | 'pro'>('free');
  const [singleUnlocked, setSingleUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<'protocol' | 'contra' | 'homecare'>('protocol');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [selfCheck, setSelfCheck] = useState({
    consult: false,
    hygiene: false,
    dosage: false,
    followup: false,
  });

  useEffect(() => {
    setMounted(true);
    setPlan(getUser().plan);
    setSingleUnlocked(isLessonUnlocked(lesson.slug));
  }, [lesson.slug, tick]);

  const locked = useMemo(() => {
    if (!mounted) return true;
    if (singleUnlocked) return false;
    if (plan === 'pro') return false;
    if (plan === 'entry' && lesson.level === 'entry') return false;
    return true;
  }, [lesson.level, mounted, plan, singleUnlocked]);

  if (locked) {
    const microPrice = lesson.level === 'pro' ? 79 : 39;

    return (
      <div className="relative pb-6">
        <span className="pill">{lesson.level.toUpperCase()} · {lesson.category}</span>
        <h1 className="font-serif text-4xl mt-4">{lesson.title}</h1>
        <p className="text-muted mt-3 max-w-3xl">{lesson.description}</p>

        <div className="mt-8 grid lg:grid-cols-[1.45fr_0.9fr] gap-6 pointer-events-none select-none">
          <div className="card p-2 relative overflow-hidden">
            <div className="w-full rounded-xl aspect-video border border-subtle bg-[color-mix(in_oklab,var(--card)_86%,black_14%)] flex flex-col items-center justify-center">
              <p className="text-4xl">🙈</p>
              <p className="mt-2 font-semibold">Video protejat</p>
              <p className="text-sm text-muted mt-1">Lecția completă este disponibilă după deblocare</p>
            </div>
            <div className="absolute inset-x-2 bottom-2 h-44 rounded-b-xl bg-gradient-to-t from-[var(--card)] to-transparent" />
          </div>

          <aside className="card p-5 relative overflow-hidden">
            <h2 className="font-serif text-2xl">Comentarii pe timeline</h2>
            <p className="text-muted mt-2 text-sm">Disponibile după deblocare</p>
            <ul className="mt-5 space-y-3">
              <li className="rounded-xl border border-subtle p-3 text-muted">00:43 · Feedback contextual</li>
              <li className="rounded-xl border border-subtle p-3 text-muted">02:18 · Notițe aplicare</li>
              <li className="rounded-xl border border-subtle p-3 text-muted">04:06 · Recomandări protocol</li>
            </ul>
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[var(--card)] to-transparent" />
          </aside>
        </div>

        <div className="card p-6 mt-8 relative overflow-hidden pointer-events-none select-none">
          <h2 className="font-serif text-2xl">Structură lecție</h2>
          <p className="text-muted mt-2">Vezi ce include această lecție: pașii practici, exercițiile aplicate și produsele recomandate.</p>
          <div className="mt-4 space-y-2 text-muted">
            <p>• Introducere și obiective tratament</p>
            <p>• Evaluare clientă și contraindicații</p>
            <p>• Ordinea aplicării produselor</p>
            <p>• Erori frecvente în practică</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[var(--card)] to-transparent" />
        </div>

        <div className="card mt-6 h-44 relative overflow-hidden pointer-events-none select-none">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[color-mix(in_oklab,var(--card)_80%,transparent)] to-[var(--card)]" />
          <p className="absolute bottom-4 left-4 text-xs text-muted">Conținutul complet continuă după deblocare</p>
        </div>

        <div className="absolute inset-x-0 top-[420px] bottom-0 bg-gradient-to-b from-transparent via-[color-mix(in_oklab,var(--background)_65%,transparent)] to-[var(--background)] pointer-events-none" />
        <div className="absolute inset-x-0 top-[420px] flex justify-center pointer-events-none">
          <div className="mt-10 card p-5 w-full max-w-2xl mx-4 pointer-events-auto">
            <p className="font-semibold">Continuă lecția completă</p>
            <p className="text-sm text-muted mt-1">Ai văzut structura lecției. Activează accesul pentru video complet, pașii detaliați și recomandările aplicate.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/abonamente" className="btn-primary">Vezi abonamentele</Link>
              <button
                className="btn-secondary"
                onClick={() => {
                  unlockLesson(lesson.slug);
                  setTick((x) => x + 1);
                }}
              >
                Deblochează lecția · {microPrice} lei
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <span className="pill">{lesson.level.toUpperCase()} · {lesson.category}</span>
      <h1 className="font-serif text-4xl mt-4">{lesson.title}</h1>
      <p className="text-muted mt-3 max-w-3xl">{lesson.description}</p>

      <div className="mt-8">
        <VideoPreviewGate src={lesson.videoUrl} title={lesson.title} previewSec={15} comments={timelineComments} />
      </div>

      <section className="card p-6 mt-8">
        <h2 className="font-serif text-3xl">Ghid complet de implementare în salon</h2>
        <p className="text-muted mt-3">
          Modulul extinde lecția video cu pași operaționali, standarde de igienă, flux de comunicare cu clienta și
          recomandări post-tratament pentru retenție mai bună.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button className={`btn-secondary !px-4 !py-2 ${activeTab === 'protocol' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setActiveTab('protocol')}>Protocol</button>
          <button className={`btn-secondary !px-4 !py-2 ${activeTab === 'contra' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setActiveTab('contra')}>Contraindicații</button>
          <button className={`btn-secondary !px-4 !py-2 ${activeTab === 'homecare' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setActiveTab('homecare')}>Îngrijire acasă</button>
        </div>

        <div className="mt-5 text-muted leading-7">
          {activeTab === 'protocol' ? (
            <ul className="list-disc pl-5 space-y-2">
              <li>Evaluare inițială: tip de ten, sensibilitate, istoric reacții, obiectiv principal clientă.</li>
              <li>Pregătire: demachiere dublă, curățare specifică și stabilirea toleranței la active.</li>
              <li>Aplicare stratificată: activ principal + suport barieră + sigilare hidratantă.</li>
              <li>Închidere ședință: instrucțiuni clare 24h / 72h + plan următoare vizită.</li>
            </ul>
          ) : null}
          {activeTab === 'contra' ? (
            <ul className="list-disc pl-5 space-y-2">
              <li>Evită activele puternice pe piele cu eritem activ sau exfoliere recentă.</li>
              <li>Nu combina două exfolieri chimice în aceeași sesiune fără test de toleranță.</li>
              <li>În caz de medicație dermatologică, ajustează frecvența și concentrația produselor.</li>
              <li>Documentează orice reacție și actualizează protocolul la vizita următoare.</li>
            </ul>
          ) : null}
          {activeTab === 'homecare' ? (
            <ul className="list-disc pl-5 space-y-2">
              <li>Rutina minimă: curățare blândă + ser țintit + cremă reparatoare + SPF.</li>
              <li>Mesaj de urmărire la 24h, cu recomandări și diferențiere între reacții normale și semne de alertă.</li>
              <li>Recomandare etică: maximum 1-2 produse complementare, argumentate pe obiectivul clientei.</li>
              <li>Plan pe 30 zile: ajustare la ziua 7, 14 și 30 pentru rezultate stabile.</li>
            </ul>
          ) : null}
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-6 mt-8">
        <article className="card p-6">
          <h3 className="font-serif text-2xl">Checklist operațional înainte de clientă</h3>
          <div className="mt-4 space-y-3">
            <label className="flex items-center gap-3"><input type="checkbox" checked={selfCheck.consult} onChange={(e) => setSelfCheck((s) => ({ ...s, consult: e.target.checked }))} /><span>Consult inițial + obiectiv tratament confirmat</span></label>
            <label className="flex items-center gap-3"><input type="checkbox" checked={selfCheck.hygiene} onChange={(e) => setSelfCheck((s) => ({ ...s, hygiene: e.target.checked }))} /><span>Protocol igienă și instrumentar complet</span></label>
            <label className="flex items-center gap-3"><input type="checkbox" checked={selfCheck.dosage} onChange={(e) => setSelfCheck((s) => ({ ...s, dosage: e.target.checked }))} /><span>Dozaj active pregătit în funcție de sensibilitate</span></label>
            <label className="flex items-center gap-3"><input type="checkbox" checked={selfCheck.followup} onChange={(e) => setSelfCheck((s) => ({ ...s, followup: e.target.checked }))} /><span>Mesaj de urmărire 24h/72h pregătit pentru trimitere</span></label>
          </div>
          <p className="text-muted mt-4 text-sm">
            Progres: {Object.values(selfCheck).filter(Boolean).length}/4 pași completați.
          </p>
        </article>

        <article className="card p-6">
          <h3 className="font-serif text-2xl">Întrebări frecvente din practică</h3>
          {[ 
            'Ce fac dacă apare sensibilitate după primul strat de activ?',
            'Cum ajustez protocolul pentru pori mari + deshidratare?',
            'Când recomand schimbarea produsului pentru acasă?'
          ].map((q, idx) => (
            <div key={q} className="mt-3 border border-subtle rounded-xl">
              <button className="w-full text-left p-3 font-medium" onClick={() => setExpandedFaq((curr) => (curr === idx ? null : idx))}>{q}</button>
              {expandedFaq === idx ? (
                <p className="px-3 pb-3 text-muted text-sm">
                  Răspuns practic: verifici toleranța, reduci intensitatea, consolidezi bariera cutanată și ajustezi
                  frecvența la următoarele ședințe în funcție de răspunsul clientei.
                </p>
              ) : null}
            </div>
          ))}
        </article>
      </section>

      <DemoLessonLab />

      <section className="card p-6 mt-8">
        <h3 className="font-serif text-2xl">Studiu de caz extins</h3>
        <p className="text-muted mt-3 leading-7">
          Clientă, 34 ani, ten mixt deshidratat, pori vizibili și reactivitate sezonieră. Obiectiv: uniformizare textură,
          reducerea luciului în zona T și confort crescut post-tratament. Strategia recomandată include protocol gradual,
          monitorizare pe 4 săptămâni și ajustare homecare în funcție de toleranță.
        </p>
        <p className="text-muted mt-3 leading-7">
          În vizita 1 se prioritizează bariera, în vizita 2 se introduce activul țintit în ritm controlat, iar în vizita 3
          se optimizează rezultatul prin combinarea tratamentului de cabinet cu produse de întreținere cu risc redus de
          iritație. Acest flux oferă rezultate predictibile și retenție mai bună a clientelei.
        </p>
      </section>

      <div className="mt-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-3xl">Produse recomandate pentru lecție</h2>
            <p className="text-muted mt-2">Produse alese pentru a completa protocolul și a menține rezultatele între ședințe.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
