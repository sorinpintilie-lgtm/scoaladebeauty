import { resources } from '@/data/resources';
import ResourcesHub from '@/components/ResourcesHub';

export default function ResourcesPage() {
  return (
    <section className="section-main">
      <div className="container-main">
        <h1 className="font-serif text-4xl">Resurse profesionale</h1>
        <p className="text-muted mt-3">Centru de documentare pentru proceduri, checklists operaționale și implementare în salon.</p>

        <div className="mt-6 card p-4 md:p-6 overflow-hidden">
          <div className="grid md:grid-cols-[0.9fr_1fr] gap-5 items-stretch">
            <article className="rounded-2xl bg-[color-mix(in_oklab,var(--card)_93%,transparent)] p-3 border border-[color-mix(in_oklab,var(--accent)_18%,transparent)] shadow-[0_10px_28px_rgba(0,0,0,0.12)]">
              <img
                src="/portrait-of-charming-woman-near-green-flower-apply-2026-01-08-01-54-06-utc.jpg"
                alt="Rutină profesională de îngrijire"
                className="w-full h-[320px] md:h-[360px] object-contain object-center rounded-[1.5rem] bg-[color-mix(in_oklab,var(--card)_97%,transparent)]"
              />
            </article>

            <article className="rounded-2xl bg-[color-mix(in_oklab,var(--card)_93%,transparent)] border border-[color-mix(in_oklab,var(--accent)_18%,transparent)] p-5 md:p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">Focus Resurse</p>
                <h2 className="font-serif text-2xl mt-2">Documentație clară pentru lucru organizat în cabinet</h2>
                <p className="text-muted mt-3">
                  Resursele susțin munca de zi cu zi: proceduri, checklisturi și pași clari pentru consistență în echipă.
                </p>
              </div>

              <div className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl bg-[color-mix(in_oklab,var(--card)_97%,transparent)] border border-subtle px-3 py-2">
                  <p className="font-semibold">Proceduri</p>
                  <p className="text-muted mt-1">Standard de aplicare</p>
                </div>
                <div className="rounded-xl bg-[color-mix(in_oklab,var(--card)_97%,transparent)] border border-subtle px-3 py-2">
                  <p className="font-semibold">Checklisturi</p>
                  <p className="text-muted mt-1">Control înainte de tură</p>
                </div>
                <div className="rounded-xl bg-[color-mix(in_oklab,var(--card)_97%,transparent)] border border-subtle px-3 py-2">
                  <p className="font-semibold">Implementare</p>
                  <p className="text-muted mt-1">Flux clar în salon</p>
                </div>
              </div>
            </article>
          </div>
        </div>

        <ResourcesHub resources={resources} />
      </div>
    </section>
  );
}

