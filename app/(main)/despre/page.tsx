export default function DesprePage() {
  const collaborations = [
    'Speaker invitat · Skin Summit România',
    'Trainer · Beauty Pro Conference',
    'Panel expert · Aesthetic Clinic Days',
    'Invitat special · Derma Education Week',
    'Mentor · Salon Leaders Forum',
    'Formator · Cosmetic Insight Talks',
    'Colaborator · Pro Skin Networking',
    'Partener educațional · Beauty Business Circle',
  ];

  const highlights = [
    {
      title: 'Abordare clinică și clară',
      text: 'Fiecare protocol este explicat simplu, cu pași aplicabili imediat în cabinet și criterii clare de adaptare.',
    },
    {
      title: 'Experiență practică reală',
      text: 'Metodologia pornește din lucrul direct cu clientele, nu din teorie generică sau recomandări greu de pus în practică.',
    },
    {
      title: 'Comunicare profesionistă cu clienta',
      text: 'Accent pe educare, încredere și recomandări etice, astfel încât rezultatele să fie susținute și acasă.',
    },
  ];

  const timeline = [
    {
      year: '2026',
      title: 'Mentorat avansat și consolidare profesională',
      desc: 'Coordonează programe de mentorat orientate pe standardizare, decizie clinică și rezultate stabile în cabinet.',
    },
    {
      year: '2025',
      title: 'Extinderea colaborărilor educaționale',
      desc: 'Participă la evenimente de profil și dezvoltă formate de training aplicat pentru profesioniști din toată țara.',
    },
    {
      year: '2024',
      title: 'Optimizarea metodologiei de predare',
      desc: 'Actualizează structura cursurilor cu accent pe claritate, adaptare la cazuri reale și progres măsurabil.',
    },
    {
      year: '2023',
      title: 'Integrarea studiilor de caz complexe',
      desc: 'Introduce scenarii practice extinse pentru piele sensibilă, reactivă și tratamente cu toleranță variabilă.',
    },
    {
      year: '2022',
      title: 'Consolidarea prezenței în comunitatea profesională',
      desc: 'Devine o voce constantă în zona de educație cosmetică orientată pe rigoare și aplicabilitate.',
    },
    {
      year: '2021',
      title: 'Dezvoltarea traseelor de formare pe niveluri',
      desc: 'Structurează parcursuri de învățare pentru începători și profesioniști care urmăresc perfecționarea.',
    },
    {
      year: '2020',
      title: 'Adaptarea formării la format hibrid',
      desc: 'Combină instruirea practică și suportul educațional digital pentru continuitate în pregătire.',
    },
    {
      year: '2019',
      title: 'Structurarea protocolului propriu de lucru',
      desc: 'Definește un model clar: analiză, aplicare controlată, evaluare și recomandare personalizată.',
    },
    {
      year: '2018',
      title: 'Creșterea activității de trainer',
      desc: 'Susține sesiuni recurente de formare practică pentru cosmeticieni aflați în etapa de consolidare.',
    },
    {
      year: '2017',
      title: 'Perfecționare profesională continuă',
      desc: 'Aprofundează tehnici de tratament și comunicare profesională orientată pe retenția clientelei.',
    },
    {
      year: '2016',
      title: 'Primele programe de formare',
      desc: 'Susține primele sesiuni dedicate tehnicilor de bază pentru cosmeticieni aflați la început de drum.',
    },
  ];

  const marqueeItems = [...collaborations, ...collaborations];

  return (
    <div>
      <section className="section-main pb-4 md:pb-6">
        <div className="container-main grid grid-cols-2 lg:grid-cols-[1.05fr_0.95fr] gap-3 md:gap-8 items-center">
          <div className="relative max-w-[460px] xl:max-w-[500px] mx-auto w-full">
            <img
              src="/headshot.png"
              alt="Gabriel Gheorghiță"
              className="w-full rounded-3xl border-subtle object-cover object-center h-[520px] sm:h-[620px] md:h-[760px]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[color-mix(in_oklab,var(--card)_82%,black_18%)] border border-subtle p-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Fondator</p>
              <p className="font-semibold mt-1">Gabriel Gheorghiță</p>
            </div>
          </div>

          <div>
            <span className="pill">Despre Gabriel Gheorghiță</span>
            <h1 className="font-serif text-2xl md:text-5xl mt-3 md:mt-4 leading-tight">
              Cosmetician și educator cu focus pe performanță reală în cabinet
            </h1>
            <p className="text-muted mt-3 md:mt-4 leading-6 md:leading-7 text-sm md:text-base">
              Gabriel Gheorghiță este recunoscut pentru stilul său de predare clar, practic și orientat pe rezultate măsurabile.
              Formarea pe care o oferă pune accent pe tehnică corectă, coerență între pași și adaptare responsabilă la nevoile
              fiecărei cliente.
            </p>
            <p className="text-muted mt-2 md:mt-3 leading-6 md:leading-7 text-sm md:text-base">
              În activitatea sa, combină experiența directă din cabinet cu un cadru educațional modern, construit pentru
              profesioniști care își doresc evoluție reală, standardizare și încredere în deciziile de tratament.
            </p>
          </div>
        </div>
      </section>

      <section className="pt-1 md:pt-2 pb-7 md:pb-10">
        <div className="container-main grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <article className="card p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">10+ ani</p>
            <p className="text-sm text-muted mt-1">Experiență în cosmetică profesională</p>
          </article>
          <article className="card p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">1000+</p>
            <p className="text-sm text-muted mt-1">Ore de practică și formare</p>
          </article>
          <article className="card p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">50+</p>
            <p className="text-sm text-muted mt-1">Workshopuri și sesiuni dedicate</p>
          </article>
          <article className="card p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">100%</p>
            <p className="text-sm text-muted mt-1">Orientare pe aplicabilitate</p>
          </article>
        </div>
      </section>

      <section className="pt-0 pb-7 md:pb-10">
        <div className="container-main grid grid-cols-2 gap-3 md:gap-6 items-stretch">
          <article className="card p-4 md:p-6">
            <h2 className="font-serif text-3xl">Viziune profesională</h2>
            <p className="text-muted mt-4 leading-7">
              Gabriel promovează o cosmetologie bazată pe rigoare, responsabilitate și respect pentru biologia pielii.
              Fiecare intervenție trebuie să fie argumentată, dozată corect și susținută de un plan clar de monitorizare.
            </p>
          </article>

          <article className="card p-4 md:p-6">
            <h2 className="font-serif text-3xl">Stil de mentorat</h2>
            <p className="text-muted mt-4 leading-7">
              Stilul său este direct, calm și orientat pe clarificarea deciziilor din cabinet. Explică nu doar ce se face,
              ci și de ce se face, astfel încât cursanții să poată adapta protocolul corect în contexte diferite.
            </p>
          </article>
        </div>
      </section>

      <section className="pt-0 pb-10">
        <div className="container-main">
          <article className="card p-6">
            <h2 className="font-serif text-3xl">Repere care îl definesc</h2>
            <div className="mt-5 grid md:grid-cols-3 gap-4">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-2xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-4">
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-sm text-muted mt-2">{item.text}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="pt-0 pb-10">
        <div className="container-main">
          <h2 className="font-serif text-3xl mb-4">Colaborări și apariții profesionale</h2>
        </div>
        <div className="ticker-marquee border-y border-subtle bg-[color-mix(in_oklab,var(--card)_96%,transparent)]">
          <div className="ticker-track" aria-label="Lista colaborărilor lui Gabriel Gheorghiță">
            {marqueeItems.map((item, index) => (
              <span key={`${item}-${index}`} className="ticker-item">{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-0 pb-10">
        <div className="container-main grid lg:grid-cols-3 gap-5">
          <article className="card overflow-hidden lg:col-span-2">
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=80"
              alt="Gabriel Gheorghiță în sesiune de formare"
              className="w-full h-[360px] object-cover object-top"
            />
            <div className="p-6">
              <h3 className="font-serif text-2xl">Educație construită pe experiență directă</h3>
              <p className="text-muted mt-3 leading-7">
                Prezentările și cursurile susținute de Gabriel urmăresc un standard clar: informație relevantă, logică de
                aplicare și exemple concrete din practică. Accentul este pus pe rezultate predictibile și decizii corecte,
                chiar și în cazuri sensibile sau complexe.
              </p>
            </div>
          </article>

          <article className="card overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80"
              alt="Detalii din activitatea profesională"
              className="w-full h-[360px] object-cover object-top"
            />
            <div className="p-6">
              <h3 className="font-serif text-2xl">Rigoare și atenție la detalii</h3>
              <p className="text-muted mt-3 leading-7">
                Fiecare recomandare este fundamentată pe evaluare, toleranță și obiectiv. Această disciplină în lucru este
                unul dintre motivele pentru care este apreciat în comunitatea profesională.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="pt-0 pb-4">
        <div className="container-main card p-4 md:p-7">
          <h2 className="font-serif text-3xl">Parcurs profesional</h2>
          <div className="relative mt-8">
            <div className="md:hidden absolute right-2 top-2 bottom-2 w-px bg-[color-mix(in_oklab,var(--accent)_38%,transparent)]" />
            <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px bg-[color-mix(in_oklab,var(--accent)_38%,transparent)] -translate-x-1/2" />

            <div className="space-y-6">
              {timeline.map((item, index) => {
                const isRight = index % 2 === 0;

                return (
                  <div key={item.year + item.title} className="relative md:grid md:grid-cols-[1fr_56px_1fr] md:items-stretch">
                    <div className="hidden md:block">
                      {!isRight ? (
                        <article className="rounded-2xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-4 md:p-5 md:mr-2 md:text-right">
                          <p className="text-sm font-semibold text-[var(--accent)]">{item.year}</p>
                          <p className="font-semibold mt-1">{item.title}</p>
                          <p className="text-sm text-muted mt-2 leading-7">{item.desc}</p>
                        </article>
                      ) : (
                        <div className="h-full" />
                      )}
                    </div>

                    <div className="hidden md:flex items-center justify-center relative">
                      <span className="h-3.5 w-3.5 rounded-full bg-[var(--accent)] shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_22%,transparent)] z-10" />
                    </div>

                    <div className="hidden md:block">
                      {isRight ? (
                        <article className="rounded-2xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-4 md:p-5 md:ml-2">
                          <p className="text-sm font-semibold text-[var(--accent)]">{item.year}</p>
                          <p className="font-semibold mt-1">{item.title}</p>
                          <p className="text-sm text-muted mt-2 leading-7">{item.desc}</p>
                        </article>
                      ) : (
                        <div className="h-full" />
                      )}
                    </div>

                    <article className="md:hidden rounded-2xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-3 pr-8 relative">
                      <span className="absolute right-[2px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-[var(--accent)] shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_22%,transparent)]" />
                      <p className="text-sm font-semibold text-[var(--accent)]">{item.year}</p>
                      <p className="font-semibold mt-1">{item.title}</p>
                      <p className="text-sm text-muted mt-2 leading-6">{item.desc}</p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-0">
        <div className="w-full border-y border-subtle bg-[linear-gradient(120deg,color-mix(in_oklab,var(--card)_88%,black_12%),color-mix(in_oklab,var(--accent)_18%,transparent))]">
          <div className="container-main py-10 md:py-14 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">După inspirație urmează pașii clari</p>
              <h2 className="font-serif text-3xl md:text-4xl mt-3 leading-tight">
                Transformă inspirația în acțiuni clare pentru următoarele 30 de zile
              </h2>
              <p className="text-muted mt-4 leading-7 max-w-3xl">
                Un plan simplu și aplicabil: lecții clare, pași practici și resurse utile pentru organizarea activității în
                cabinet. Accentul rămâne pe progres constant și rezultate vizibile, fără complicații inutile.
              </p>
            </div>

            <aside className="card p-5 md:p-6">
              <p className="font-semibold">Plan recomandat de pornire</p>
              <ol className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs">1</span>
                  <span>Se alege un modul relevant din Academy și se notează 3 obiective clare de aplicare.</span>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs">2</span>
                  <span>Se aplică protocolul pe 2-3 cazuri similare și se documentează rezultatele.</span>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs">3</span>
                  <span>Se optimizează rutina cu resursele utile și se stabilește următorul pas de creștere.</span>
                </li>
              </ol>

              <div className="mt-5 flex flex-nowrap gap-2 items-center justify-end">
                <a href="/academy" className="btn-primary !px-3 !py-2 !text-sm whitespace-nowrap">Vezi lecțiile</a>
                <a href="/resurse" className="btn-secondary !px-3 !py-2 !text-sm whitespace-nowrap">Vezi resursele</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

