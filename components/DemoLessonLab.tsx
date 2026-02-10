'use client';

import { useMemo, useState } from 'react';

export default function DemoLessonLab() {
  const hydrationLevels = ['Foarte scăzută', 'Scăzută', 'Medie', 'Bună', 'Optimă'];
  const sensitivityLevels = ['Minimă', 'Ușoară', 'Moderată', 'Ridicată', 'Foarte ridicată'];
  const sebumLevels = ['Foarte redus', 'Redus', 'Echilibrat', 'Ridicat', 'Foarte ridicat'];

  const [hydrationIdx, setHydrationIdx] = useState(2);
  const [sensitivityIdx, setSensitivityIdx] = useState(2);
  const [sebumIdx, setSebumIdx] = useState(2);

  const recommendation = useMemo(() => {
    if (sensitivityIdx >= 3) {
      return {
        protocol: 'Protocol Calm & Repair',
        steps: [
          'Curățare blândă, fără exfolianți în ședința curentă',
          'Ser calmant cu panthenol/centella în 2 straturi subțiri',
          'Cremă reparatoare + SPF mineral la final',
        ],
      };
    }

    if (sebumIdx >= 3 && hydrationIdx <= 2) {
      return {
        protocol: 'Protocol Sebum Control',
        steps: [
          'Curățare + degresare locală zona T',
          'Niacinamide 5-10% + mască purifiantă 8-10 minute',
          'Hidratare lejeră non-comedogenică + SPF',
        ],
      };
    }

    if (hydrationIdx <= 1) {
      return {
        protocol: 'Protocol Rehidratare Barieră',
        steps: [
          'Curățare cremoasă fără spumare agresivă',
          'Ser cu acid hialuronic + ceramide',
          'Cremă ocluzivă lejeră și recomandare homecare 14 zile',
        ],
      };
    }

    return {
      protocol: 'Protocol Întreținere Premium',
      steps: [
        'Curățare echilibrată + tonifiere',
        'Active ușoare în layering controlat',
        'Hidratare + protecție UV, plan de menținere lunar',
      ],
    };
  }, [hydrationIdx, sensitivityIdx, sebumIdx]);

  return (
    <article className="card p-6 mt-8">
      <h2 className="font-serif text-2xl">Asistent pentru alegerea protocolului</h2>
      <p className="text-muted mt-2">Selectezi starea pielii clientei și primești un protocol recomandat, ușor de aplicat în salon.</p>

      <div className="mt-5 grid md:grid-cols-3 gap-4">
        <label className="text-sm">Hidratare: <strong>{hydrationLevels[hydrationIdx]}</strong>
          <input type="range" min={0} max={4} step={1} value={hydrationIdx} onChange={(e) => setHydrationIdx(Number(e.target.value))} className="w-full mt-2" />
        </label>
        <label className="text-sm">Sensibilitate: <strong>{sensitivityLevels[sensitivityIdx]}</strong>
          <input type="range" min={0} max={4} step={1} value={sensitivityIdx} onChange={(e) => setSensitivityIdx(Number(e.target.value))} className="w-full mt-2" />
        </label>
        <label className="text-sm">Sebum: <strong>{sebumLevels[sebumIdx]}</strong>
          <input type="range" min={0} max={4} step={1} value={sebumIdx} onChange={(e) => setSebumIdx(Number(e.target.value))} className="w-full mt-2" />
        </label>
      </div>

      <div className="mt-5">
        <p className="text-muted">Protocol recomandat: <strong>{recommendation.protocol}</strong></p>
        <ol className="mt-3 space-y-2 text-muted list-decimal pl-5">
          {recommendation.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </article>
  );
}
