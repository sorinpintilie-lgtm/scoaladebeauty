import { products } from '@/data/products';
import { formatPrice } from '@/lib/format';
import Link from 'next/link';
import SimilarProductsCarousel from '@/components/SimilarProductsCarousel';
import ProductImageGallery from '@/components/ProductImageGallery';

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) return <section className="section-main"><div className="container-main">Produsul nu a fost găsit.</div></section>;

  const related = products
    .filter((p) => p.id !== product.id)
    .filter((p) => p.type === product.type || p.concerns.some((c) => product.concerns.includes(c)))
    .slice(0, 8);

  const galleryImages = [
    product.image,
    ...related.slice(0, 4).map((item) => item.image),
  ].slice(0, 5);

  const paired = products
    .filter((p) => p.id !== product.id)
    .filter((p) => p.courseTags.some((t) => product.courseTags.includes(t)))
    .slice(0, 2);

  const bundlePick = paired[0];
  const bundlePrice = bundlePick ? product.price + bundlePick.price : product.price;
  const bundleDiscount = bundlePick ? 24 : 0;
  const bundleFinalPrice = bundlePrice - bundleDiscount;

  const typeLabel: Record<string, string> = {
    ser: 'ser',
    cleanser: 'cleanser',
    spf: 'SPF',
    mask: 'mască',
    cream: 'cremă',
    toner: 'toner',
    mist: 'mist',
  };

  const typeStep: Record<string, string> = {
    ser: 'Aplică 2-3 picături și masează până la absorbție completă',
    cleanser: 'Masează pe pielea umedă 45-60 secunde, apoi clătește cu apă călduță',
    spf: 'Aplică 2 degete de produs la finalul rutinei, inclusiv pe gât',
    mask: 'Aplică strat uniform 8-10 minute, evită zona perioculară și îndepărtează delicat',
    cream: 'Aplică 1-2 pompe și sigilează zonele sensibile cu presiune ușoară',
    toner: 'Aplică pe dischetă sau palme, apoi presează ușor pe zonele cu textură',
    mist: 'Pulverizează 3-5 pufuri între etapele protocolului și după proceduri',
  };

  const activeNotes: Record<string, string> = {
    ser: 'Conține activi concentrați pentru corecție țintită, cu absorbție rapidă și control bun al dozajului în cabinet.',
    cleanser: 'Bază de curățare blândă, potrivită pentru pregătirea pielii înainte de active fără să compromită bariera.',
      spf: 'Filtre fotostabile și textură elegantă pentru utilizare zilnică, inclusiv după tratamente profesionale.',
    mask: 'Complex purifiant + calmant, util în protocoale pentru pori, exces de sebum și suprafață încărcată.',
    cream: 'Lipid-repair focus pentru refacerea confortului cutanat și reducerea reactivității post-procedură.',
    toner: 'Exfoliere progresivă și controlată, ideală pentru textură neuniformă când este introdusă etapizat.',
    mist: 'Sprijin pentru confort imediat și calmare vizibilă în momentele de sensibilitate sau disconfort.',
  };

  const qaByType: Record<string, { q: string; a: string }[]> = {
    ser: [
      { q: 'Când îl introduc?', a: 'După curățare, înainte de cremă.' },
      { q: 'Cu ce îl combin?', a: 'Cu cremă de barieră și SPF dimineața.' },
      { q: 'Cât de des?', a: 'Inițial 3-4 seri/săptămână, apoi ajustezi după toleranță.' },
    ],
    cleanser: [
      { q: 'Dimineața și seara?', a: 'Da, în special când există sensibilitate sau protocol activ.' },
      { q: 'Îndepărtează SPF?', a: 'Da, recomandat în dublă curățare când SPF-ul e rezistent.' },
      { q: 'Uscă pielea?', a: 'Nu, formula este gândită pentru confort post-curățare.' },
    ],
    spf: [
      { q: 'Cât aplic?', a: 'Regula celor 2 degete pentru față, plus gât separat.' },
      { q: 'Se reaplică?', a: 'Da, la 2-3 ore când există expunere solară.' },
      { q: 'Merge sub machiaj?', a: 'Da, finish-ul este stabil și compatibil cu makeup.' },
    ],
    mask: [
      { q: 'Cât timp o las?', a: '8-10 minute, fără a lăsa masca să se usuce excesiv.' },
      { q: 'De câte ori pe săptămână?', a: '1-2 aplicări, în funcție de încărcarea pielii.' },
      { q: 'Unde se aplică?', a: 'Prioritar în zona T și zonele cu pori vizibili.' },
    ],
    cream: [
      { q: 'Când o folosesc?', a: 'La finalul rutinei, pentru sigilarea hidratării.' },
      { q: 'Este potrivită după proceduri?', a: 'Da, e ideală pentru calmare post-tratament.' },
      { q: 'Se potrivește tenului sensibil?', a: 'Da, este focusată pe suportul barierei cutanate.' },
    ],
    toner: [
      { q: 'Cum introduc exfoliantul?', a: 'Gradual, 2-3 seri/săptămână la început.' },
      { q: 'Cu ce îl combin?', a: 'Cu produse calmante și protecție solară zilnică.' },
      { q: 'Pot avea sensibilitate?', a: 'Da, de aceea dozajul progresiv este esențial.' },
    ],
    mist: [
      { q: 'Când pulverizez?', a: 'Între pași, după proceduri sau când apare disconfort.' },
      { q: 'Merge peste machiaj?', a: 'Da, ajută la confort fără a încărca tenul.' },
      { q: 'E util pentru roșeață?', a: 'Da, este gândit exact pentru calmare rapidă.' },
    ],
  };

  const keyBenefits = [
    `Țintește: ${product.concerns[0] ?? 'echilibrarea pielii'}`,
    `Format profesional ${product.formatMl} ml, potrivit pentru protocol + homecare`,
    `Compatibil cu lecțiile din academie: ${product.courseTags.slice(0, 2).join(' + ')}`,
  ];

  const protocol = [
    'Curățare blândă și pregătirea pielii (2-3 min)',
    typeStep[product.type],
    'Sigilează cu cremă de barieră + SPF dimineața',
  ];

  const whyPick = [
    `Acțiune țintită pentru ${product.concerns[0] ?? 'nevoile principale ale clientului'}`,
    `Textură potrivită pentru ${typeLabel[product.type]} cu integrare ușoară în layering`,
    `Eficient în protocoale de cabinet + recomandare simplă pentru homecare`,
    `Corelat direct cu lecțiile academiei: ${product.courseTags.slice(0, 2).join(', ')}`,
  ];

  const qa = qaByType[product.type];

  return (
    <section className="section-main">
      <div className="container-main space-y-8">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
          <div className="h-[520px] lg:h-[620px] rounded-3xl bg-[color-mix(in_oklab,var(--card)_95%,transparent)] p-1 lg:p-2 flex flex-col">
            <ProductImageGallery images={galleryImages} productName={product.name} />
          </div>

          <article className="card p-6 h-[520px] lg:h-[620px] overflow-y-auto custom-scrollbar flex flex-col">
            <div className="flex items-center justify-between gap-3">
              <span className="pill">{product.tag}</span>
              <span className="text-xs text-muted">SKU {product.id.toUpperCase()}</span>
            </div>

            <h1 className="font-serif text-3xl mt-3">{product.name}</h1>
            <p className="text-muted mt-3">{product.shortDesc}</p>

            <div className="mt-5 grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-xl border-subtle bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">
                <p className="text-[11px] uppercase tracking-wide text-muted">Brand</p>
                <p className="font-medium">{product.brand}</p>
              </div>
              <div className="rounded-xl border-subtle bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">
                <p className="text-[11px] uppercase tracking-wide text-muted">Tip</p>
                <p className="font-medium capitalize">{typeLabel[product.type]}</p>
              </div>
              <div className="rounded-xl border-subtle bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">
                <p className="text-[11px] uppercase tracking-wide text-muted">Cantitate</p>
                <p className="font-medium">{product.formatMl} ml</p>
              </div>
              <div className="rounded-xl border-subtle bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">
                <p className="text-[11px] uppercase tracking-wide text-muted">Rating</p>
                <p className="font-medium">⭐ {Math.min(5, (product.popularity / 20 + 0.2)).toFixed(1)} / 5</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border-subtle p-4 bg-[color-mix(in_oklab,var(--accent)_10%,transparent)]">
              <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
              <p className="text-xs text-muted mt-1">Livrare în 24-48h • Retur în 14 zile • Factură pe firmă</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button className="btn-primary w-full">Adaugă în coș</button>
                <Link href="/checkout" className="btn-secondary w-full text-center">Finalizează comanda</Link>
              </div>
            </div>

            <div className="mt-4 text-sm text-muted space-y-2">
              <p><span className="font-semibold text-[var(--text)]">Potrivit pentru:</span> {product.concerns.join(', ')}</p>
              <p><span className="font-semibold text-[var(--text)]">Recomandat în lecții:</span> {product.courseTags.join(', ')}</p>
            </div>
          </article>
        </div>

        <div className="card p-4 lg:p-5">
          <p className="text-sm font-semibold">Ce obții în practică</p>
          <ul className="mt-3 grid sm:grid-cols-3 gap-2 text-sm text-muted">
            {keyBenefits.map((benefit) => (
              <li key={benefit} className="rounded-xl border-subtle px-3 py-2 bg-[color-mix(in_oklab,var(--card)_92%,transparent)]">• {benefit}</li>
            ))}
          </ul>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <article className="card p-5 lg:col-span-2">
            <h2 className="font-serif text-2xl">Protocol recomandat (salon + îngrijire acasă)</h2>
            <ol className="mt-4 space-y-3 text-sm text-muted">
              {protocol.map((step, index) => (
                <li key={step} className="rounded-xl border-subtle p-3 flex gap-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs font-semibold">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 rounded-xl border-subtle p-4 bg-[color-mix(in_oklab,var(--card)_95%,transparent)]">
              <p className="font-semibold text-sm">Active cheie & note profesionale</p>
              <p className="text-sm text-muted mt-2">
                {activeNotes[product.type]} Pentru rezultate constante, produsul se integrează în 2-3 ședințe consecutive,
                apoi frecvența se ajustează în funcție de răspunsul pielii și planul de îngrijire acasă.
              </p>
            </div>
          </article>

          <aside className="card p-5">
            <h3 className="font-semibold">De ce îl aleg cosmeticienii</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {whyPick.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border-subtle p-4">
              <p className="text-sm font-semibold">Întrebări frecvente</p>
              <div className="mt-3 space-y-2 text-xs text-muted">
                {qa.map((item) => (
                  <p key={item.q}><span className="text-[var(--text)] font-semibold">{item.q}</span> {item.a}</p>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {paired.length > 0 ? (
          <div className="card p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif text-2xl">Se combină excelent cu</h2>
            </div>

            {bundlePick ? (
              <div className="mt-4 rounded-2xl border-subtle p-4 bg-[color-mix(in_oklab,var(--accent)_10%,transparent)]">
                <p className="text-sm font-semibold">Pachet recomandat pentru rezultate mai rapide</p>
                <div className="mt-3 grid md:grid-cols-[1fr_auto_1fr_auto] items-center gap-3">
                  <div className="rounded-xl border-subtle bg-[var(--card)] p-3 flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="h-14 w-14 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-semibold line-clamp-1">{product.name}</p>
                      <p className="text-xs text-muted">{formatPrice(product.price)}</p>
                    </div>
                  </div>
                  <span className="text-2xl font-semibold text-[var(--accent)] text-center">+</span>
                  <div className="rounded-xl border-subtle bg-[var(--card)] p-3 flex items-center gap-3">
                    <img src={bundlePick.image} alt={bundlePick.name} className="h-14 w-14 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-semibold line-clamp-1">{bundlePick.name}</p>
                      <p className="text-xs text-muted">{formatPrice(bundlePick.price)}</p>
                    </div>
                  </div>
                  <div className="text-right md:text-left">
                    <p className="text-xs text-muted line-through">{formatPrice(bundlePrice)}</p>
                    <p className="text-lg font-semibold">{formatPrice(bundleFinalPrice)}</p>
                    <p className="text-xs text-muted">Economisești {formatPrice(bundleDiscount)}</p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border-subtle bg-[var(--card)] p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-sm text-muted">Combinație recomandată pentru rezultate vizibile mai rapid și o rutină completă acasă.</p>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    <Link href="/checkout" className="btn-primary !py-2.5">Finalizează comanda pentru pachet</Link>
                    <Link href={`/shop/${bundlePick.id}`} className="btn-secondary !py-2.5">Vezi produsul complementar</Link>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="mt-4 grid md:grid-cols-2 gap-4">
              {paired.map((item) => (
                <Link key={item.id} href={`/shop/${item.id}`} className="rounded-xl border-subtle p-3 flex gap-3 hover:bg-[color-mix(in_oklab,var(--accent)_8%,transparent)] transition-colors">
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
                  <div>
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-xs text-muted mt-1">{item.shortDesc.slice(0, 80)}...</p>
                    <p className="text-sm font-semibold mt-1">{formatPrice(item.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {related.length > 0 ? <SimilarProductsCarousel products={related} /> : null}
      </div>
    </section>
  );
}

