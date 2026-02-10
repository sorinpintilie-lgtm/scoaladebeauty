import { lessons } from '@/data/lessons';
import AcademyCatalog from '@/components/AcademyCatalog';

export default function AcademyPage() {
  return (
    <section className="section-main">
      <div className="container-main">
        <h1 className="font-serif text-4xl">Academy</h1>
        <p className="text-muted mt-3">Lecții profesionale pentru cosmeticieni, cu previzualizare disponibilă și acces complet prin abonament.</p>

        <div className="mt-6 card p-4 md:p-6">
          <div className="grid md:grid-cols-[1fr_0.9fr] gap-5 items-stretch">
            <article className="rounded-2xl bg-[color-mix(in_oklab,var(--card)_93%,transparent)] border border-[color-mix(in_oklab,var(--accent)_18%,transparent)] p-5 md:p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Focus Academy</p>
                <h2 className="font-serif text-2xl mt-2">Lecții construite pentru aplicare imediată în cabinet</h2>
                <p className="text-muted mt-3">
                  Fiecare modul include pași clari, ritm de lucru corect și indicații practice pentru rezultate constante.
                </p>
              </div>

              <div className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl bg-[color-mix(in_oklab,var(--card)_97%,transparent)] border border-subtle px-3 py-2">
                  <p className="font-semibold">Protocol</p>
                  <p className="text-muted mt-1">Pași expliciți, fără ambiguități</p>
                </div>
                <div className="rounded-xl bg-[color-mix(in_oklab,var(--card)_97%,transparent)] border border-subtle px-3 py-2">
                  <p className="font-semibold">Aplicare</p>
                  <p className="text-muted mt-1">Ordine corectă a etapelor</p>
                </div>
                <div className="rounded-xl bg-[color-mix(in_oklab,var(--card)_97%,transparent)] border border-subtle px-3 py-2">
                  <p className="font-semibold">Rezultat</p>
                  <p className="text-muted mt-1">Calitate constantă în lucru</p>
                </div>
              </div>
            </article>

            <article className="rounded-2xl bg-[color-mix(in_oklab,var(--card)_93%,transparent)] p-3 border border-[color-mix(in_oklab,var(--accent)_18%,transparent)] shadow-[0_10px_28px_rgba(0,0,0,0.14)]">
              <img
                src="/woman-standing-naked-isolated-looking-camera-take-2026-01-08-01-50-56-utc.jpg"
                alt="Aplicare cremă cu pensulă"
                className="w-full h-[320px] md:h-[360px] object-cover object-center rounded-[1.75rem]"
              />
            </article>
          </div>
        </div>

        <AcademyCatalog lessons={lessons} />
      </div>
    </section>
  );
}

