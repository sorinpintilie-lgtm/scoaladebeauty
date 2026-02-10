'use client';

export default function PromoBar() {
  return (
    <div className="promo-bar fixed top-0 inset-x-0 z-[200] border-b" role="region" aria-label="Bandă informativă">
      <div className="container-main promo-bar-inner hidden md:flex items-center justify-between gap-4 text-[13px]">
        <p className="promo-copy whitespace-nowrap">
          Concept demo • Conținut orientativ • Dezvoltat de sky.ro •{' '}
          <a href="mailto:bogdan.epure@sky.ro" className="underline-offset-2 hover:underline">bogdan.epure@sky.ro</a> •{' '}
          <a href="tel:+40758400800" className="underline-offset-2 hover:underline">+4 0758 400 800</a>
        </p>
        <a href="https://sky.ro" target="_blank" rel="noreferrer" className="promo-cta">Contact sky.ro</a>
      </div>

      <div className="container-main promo-bar-inner md:hidden grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-[12px]">
        <span className="truncate">Concept demo</span>
        <span className="justify-self-center whitespace-nowrap">Dezvoltat de sky.ro</span>
        <a href="tel:+40758400800" className="justify-self-end whitespace-nowrap underline-offset-2 hover:underline">+4 0758 400 800</a>
      </div>
    </div>
  );
}

