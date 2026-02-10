import Link from 'next/link';
import { lessons } from '@/data/lessons';
import { LessonCard } from '@/components/cards';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/format';

export default function HomePage() {
  const featuredLessons = lessons.slice(0, 6);
  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      <section className="section-main pt-4 md:pt-6">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-[1.05fr_0.95fr] gap-2 md:gap-8 lg:gap-10 items-center">
            <div className="card p-4 md:p-9 lg:p-10 min-w-0">
              <span className="hidden md:inline-flex pill !text-[10px] md:!text-xs">ȘcoalaDeBeauty.ro by Gabriel Gheorghiță</span>
              <h1 className="font-serif text-base sm:text-2xl md:text-6xl leading-tight mt-2 md:mt-5">
                <span className="md:hidden">Educație premium pentru specialiști în cosmetică</span>
                <span className="hidden md:inline">Platforma educațională premium pentru profesioniștii în cosmetologie din România</span>
              </h1>
              <p className="text-muted mt-2 md:mt-5 text-sm md:text-lg text-justify">Tutoriale video premium, protocoale aplicate în salon, liste de verificare și recomandări de produse integrate direct în lecții.</p>
              <div className="mt-3 md:mt-8 grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-3 items-start">
                <Link href="/abonamente" className="btn-primary !text-sm !px-3 !py-2 w-full md:w-auto whitespace-nowrap">Vezi abonamente</Link>
                <Link href="/academy" className="btn-secondary !text-sm !px-3 !py-2 w-full md:w-auto">
                  <span className="md:hidden whitespace-nowrap">Vezi produse</span>
                  <span className="hidden md:inline whitespace-nowrap">Accesează o lecție gratuită</span>
                </Link>
              </div>
            </div>

            <div className="relative card p-2 md:p-3 overflow-hidden min-w-0">
              <img
                src="/beauty-portrait-of-laughing-beautiful-half-naked-w-2026-01-08-02-00-03-utc.jpg"
                alt="Model într-un cadru de beauty"
                className="w-full h-[330px] sm:h-[460px] lg:h-[600px] object-cover object-center rounded-2xl scale-x-[-1]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-1 pb-2">
        <div className="container-main grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          <article className="card p-4 md:p-6 h-full flex flex-col col-span-2 md:col-span-1">
            <h3 className="font-serif text-2xl">3 lecții recomandate</h3>
            <ul className="mt-4 space-y-2 text-muted">
              <li>• Cum se aplică corect o mască de față, pas cu pas</li>
              <li>• Protocol complet pentru pori dilatați și textură neuniformă</li>
              <li>• Aplicare corectă pe straturi: active + cremă reparatoare pentru rezultate premium</li>
            </ul>
            <img
              src="/beauty-portrait-of-young-woman-with-facial-mask-lo-2026-01-08-02-00-18-utc.jpg"
              alt="Mască facială profesională"
              className="mt-auto pt-4 w-full h-44 object-cover object-center rounded-xl"
            />
          </article>
          <article className="card p-4 md:p-6 h-full flex flex-col">
            <h3 className="font-serif text-2xl">Acces simplu la lecțiile complete</h3>
            <p className="text-muted mt-4 text-justify">Lecția pornește instant, iar pentru continuare poți activa rapid un plan potrivit nevoilor tale.</p>
            <img
              src="/cropped-shot-of-woman-hands-holding-a-pipette-2026-01-09-06-39-29-utc.jpg"
              alt="Aplicare ser cu pipetă"
              className="mt-auto pt-4 w-full h-44 object-cover object-center rounded-xl"
            />
          </article>
          <article className="card p-4 md:p-6 h-full flex flex-col">
            <h3 className="font-serif text-2xl">Recomandări utile pentru acasă</h3>
            <p className="text-muted mt-4 text-justify">Recomandări de produse sub fiecare lecție, cu combinații utile pentru rezultate mai rapide și rutine complete.</p>
            <img
              src="/hands-of-millennial-diverse-women-show-jar-with-lo-2026-01-09-09-21-27-utc.jpg"
              alt="Prezentare produs pentru îngrijire"
              className="mt-auto pt-4 w-full h-44 object-cover object-center rounded-xl"
            />
          </article>
        </div>
      </section>

      <section className="pt-1 pb-6 md:pb-8">
        <div className="container-main grid grid-cols-3 gap-2 md:gap-3">
          <article className="card p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">12+</p>
            <p className="text-sm text-muted mt-1">Lecții practice structurate</p>
          </article>
          <article className="card p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">9+</p>
            <p className="text-sm text-muted mt-1">Produse profesionale recomandate</p>
          </article>
          <article className="card p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">3</p>
              <p className="text-sm text-muted mt-1">Niveluri de învățare: Gratuit, Entry, Pro</p>
          </article>
        </div>
      </section>

      <section className="pt-0 pb-10">
        <div className="container-main grid lg:grid-cols-[1.2fr_0.8fr] gap-5 items-stretch">
          <article className="card p-6 h-full">
            <h3 className="font-serif text-2xl">De ce aleg cosmeticienii platforma</h3>
            <div className="mt-4 rounded-2xl bg-[color-mix(in_oklab,var(--card)_92%,transparent)] p-3 border border-[color-mix(in_oklab,var(--accent)_20%,transparent)]">
              <div className="grid md:grid-cols-[220px_1fr] gap-4 items-center">
                <div className="rounded-xl bg-[color-mix(in_oklab,var(--card)_96%,transparent)] p-2">
                  <img
                    src="/woman-dropping-serum-on-face-on-beige-background-2026-01-08-02-03-08-utc.jpg"
                    alt="Aplicare ser pe ten"
                    className="w-full h-[300px] object-contain object-center rounded-lg"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Focus practic</p>
                  <h4 className="font-semibold mt-1">Aplicare corectă a serului în protocol profesional</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    <li className="rounded-lg bg-[color-mix(in_oklab,var(--card)_95%,transparent)] px-3 py-2">• Dozaj controlat pentru fiecare clientă</li>
                    <li className="rounded-lg bg-[color-mix(in_oklab,var(--card)_95%,transparent)] px-3 py-2">• Integrare corectă în ordinea de aplicare</li>
                    <li className="rounded-lg bg-[color-mix(in_oklab,var(--card)_95%,transparent)] px-3 py-2">• Rezultate mai stabile între ședințe</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-muted">
              <p className="rounded-xl bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">✔ Lecții clare, fără informație inutilă</p>
              <p className="rounded-xl bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">✔ Protocol aplicabil imediat în cabinet</p>
              <p className="rounded-xl bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">✔ Recomandări de produse integrate în curs</p>
              <p className="rounded-xl bg-[color-mix(in_oklab,var(--card)_94%,transparent)] px-3 py-2">✔ Resurse utile pentru echipă și organizare</p>
            </div>
          </article>

          <article className="card p-6 h-full flex flex-col">
            <p className="text-sm text-muted">Testimonial</p>
            <p className="mt-2 text-lg leading-relaxed">
              „Am aplicat protocolul exact ca în lecție și am văzut diferențe de la primele 2 ședințe. Clientele revin mai des și au mai multă încredere.”
            </p>
            <p className="mt-3 text-sm text-muted">— Andreea, cosmeticiană, București</p>
            <Link href="/academy" className="btn-secondary mt-auto inline-flex">Accesează lecțiile sugerate</Link>
          </article>
        </div>
      </section>

      <section className="section-main">
        <div className="container-main">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="font-serif text-3xl">Lecții populare</h2>
            <Link href="/academy" className="text-muted">Vezi toate →</Link>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {featuredLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--background)] via-[color-mix(in_oklab,var(--background)_85%,transparent)] to-transparent" />
            <div className="absolute inset-x-0 bottom-3 flex justify-center">
              <Link href="/academy" className="btn-primary">Vezi toate lecțiile</Link>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 mb-6 mt-14">
            <h2 className="font-serif text-3xl">Recomandări din lecții</h2>
            <Link href="/shop" className="text-muted">Vezi produsele →</Link>
          </div>
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {featuredProducts.map((product) => (
                <article key={product.id} className="card overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col">
                  <Link href={`/shop/${product.id}`} className="block">
                    <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="pill">{product.tag}</span>
                      <span className="text-xs text-muted">{product.brand}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold">{product.name}</h3>
                    <p className="text-muted mt-2 text-sm line-clamp-2">{product.shortDesc}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
                      <span className="pill capitalize">{product.type}</span>
                      <span className="pill">{product.formatMl} ml</span>
                    </div>
                    <p className="mt-4 font-semibold">{formatPrice(product.price)}</p>
                     <div className="mt-auto pt-4">
                       <Link href={`/shop/${product.id}`} className="inline-flex items-center rounded-full border border-[var(--accent)] px-3 py-1.5 text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors">
                        Vezi produsul
                       </Link>
                     </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 grid md:grid-cols-[1fr_auto] gap-3 items-center card p-4">
              <p className="text-sm text-muted">
                Produse cu eficiență dovedită, potrivite pentru lucru în cabinet și recomandări pentru îngrijirea de acasă.
              </p>
              <Link href="/shop" className="btn-primary whitespace-nowrap">Vezi toate produsele</Link>
            </div>
          </div>

          <div className="card p-6 mt-14 text-center">
            <h3 className="font-serif text-3xl">Învață. Aplică. Crește.</h3>
            <p className="text-muted mt-3 max-w-2xl mx-auto">
              Conținut video clar, protocoale pas cu pas și produse recomandate pentru rezultate reale în salon.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/academy" className="btn-primary">Accesează cursurile</Link>
              <Link href="/abonamente" className="btn-secondary">Vezi abonamentele</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-0 pb-0">
        <div className="overflow-hidden border-y border-subtle bg-[color-mix(in_oklab,var(--card)_97%,transparent)]">
          <div className="container-main py-8 md:py-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Parcurs profesional</p>
              <h3 className="font-serif text-3xl md:text-4xl mt-2">Transformă fiecare lecție într-un rezultat real în salon</h3>
              <p className="text-muted mt-3 max-w-2xl">
                Urmezi pașii din Academy, aplici protocolul pe clientă și completezi recomandarea de produse pentru acasă.
                Totul este conectat, clar și ușor de pus în practică.
              </p>

              <div className="mt-5 grid sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[var(--card)]/80 p-4">
                  <p className="text-2xl font-semibold">15 min</p>
                  <p className="text-xs text-muted mt-1">pentru o lecție aplicabilă</p>
                </div>
                <div className="rounded-2xl bg-[var(--card)]/80 p-4">
                  <p className="text-2xl font-semibold">3 pași</p>
                  <p className="text-xs text-muted mt-1">analiză • protocol • recomandare</p>
                </div>
                <div className="rounded-2xl bg-[var(--card)]/80 p-4">
                  <p className="text-2xl font-semibold">100%</p>
                  <p className="text-xs text-muted mt-1">accent pe practică reală</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--card)]/85 p-5 border border-subtle">
              <p className="font-semibold">Cum funcționează în practică</p>
              <ol className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs">1</span><span>Se accesează lecția și se urmează protocolul pas cu pas.</span></li>
                <li className="flex gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs">2</span><span>Se completează checklistul pentru consistență la fiecare clientă.</span></li>
                <li className="flex gap-3"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs">3</span><span>Se recomandă setul potrivit de produse pentru întreținerea de acasă.</span></li>
              </ol>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/academy" className="btn-primary">Accesează o lecție</Link>
                <Link href="/shop" className="btn-secondary">Vezi seturile recomandate</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
