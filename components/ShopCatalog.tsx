'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Product } from '@/data/products';
import { formatPrice } from '@/lib/format';

type ShopCatalogProps = {
  products: Product[];
};

const watchedKeywords = ['pori', 'straturi', 'reactiv', 'acnee', 'hidratare'];

export default function ShopCatalog({ products }: ShopCatalogProps) {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'all' | 'watched' | 'favorites'>('all');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [brandFilters, setBrandFilters] = useState<Record<string, boolean>>({});
  const [typeFilters, setTypeFilters] = useState<Record<string, boolean>>({});
  const [concernFilters, setConcernFilters] = useState<Record<string, boolean>>({});
  const [maxBudget, setMaxBudget] = useState(220);

  const allBrands = useMemo(() => [...new Set(products.map((p) => p.brand))], [products]);
  const allTypes = useMemo(() => [...new Set(products.map((p) => p.type))], [products]);
  const allConcerns = useMemo(() => [...new Set(products.flatMap((p) => p.concerns))], [products]);
  const budgetProgress = ((maxBudget - 60) / (220 - 60)) * 100;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const bySearch = q.length === 0 || `${p.name} ${p.shortDesc} ${p.tag}`.toLowerCase().includes(q);
      if (!bySearch) return false;

      const selectedBrands = Object.keys(brandFilters).filter((k) => brandFilters[k]);
      const selectedTypes = Object.keys(typeFilters).filter((k) => typeFilters[k]);
      const selectedConcerns = Object.keys(concernFilters).filter((k) => concernFilters[k]);

      const byBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const byType = selectedTypes.length === 0 || selectedTypes.includes(p.type);
      const byConcern = selectedConcerns.length === 0 || selectedConcerns.some((c) => p.concerns.includes(c));
      const byPrice = p.price <= maxBudget;

      if (!(byBrand && byType && byConcern && byPrice)) return false;

      if (mode === 'watched') {
        return p.courseTags.some((t) => watchedKeywords.some((k) => t.includes(k)));
      }

      if (mode === 'favorites') {
        return Boolean(favorites[p.id]);
      }

      return true;
    });

    if (mode === 'favorites') {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    }

    if (mode === 'all') {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }, [products, query, mode, favorites, brandFilters, typeFilters, concernFilters, maxBudget]);

  return (
    <>
      <div className="card p-3 md:p-5 mt-6 md:mt-8">
        <div className="grid md:grid-cols-[1fr_auto] gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Caută produse: niacinamide, SPF, calm..."
            className="w-full border border-subtle rounded-xl px-4 py-3 bg-transparent"
          />

          <div className="flex flex-wrap gap-2">
            <button className={`btn-secondary !px-4 !py-2 ${mode === 'all' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setMode('all')}>Toate</button>
            <button className={`btn-secondary !px-4 !py-2 ${mode === 'watched' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setMode('watched')}>Din lecțiile urmărite</button>
            <button className={`btn-secondary !px-4 !py-2 ${mode === 'favorites' ? '!bg-[var(--accent)] !text-white' : ''}`} onClick={() => setMode('favorites')}>Favorite</button>
          </div>
        </div>
      </div>

      <div className="mt-5 md:mt-6 grid lg:grid-cols-[0.85fr_2.15fr] gap-4 md:gap-6 items-start">
        <aside className="card p-4 md:p-5 sticky top-24 md:top-28">

          <div className="space-y-5 text-sm">
            <div>
              <p className="font-semibold mb-2">Brand</p>
              <div className="space-y-2 max-h-28 overflow-y-auto pr-1 custom-scrollbar">
                {allBrands.map((brand) => (
                  <label key={brand} className="flex items-center gap-2">
                    <input type="checkbox" checked={Boolean(brandFilters[brand])} onChange={(e) => setBrandFilters((prev) => ({ ...prev, [brand]: e.target.checked }))} />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold mb-2">Tip produs</p>
              <div className="space-y-2">
                {allTypes.map((type) => (
                  <label key={type} className="flex items-center gap-2">
                    <input type="checkbox" checked={Boolean(typeFilters[type])} onChange={(e) => setTypeFilters((prev) => ({ ...prev, [type]: e.target.checked }))} />
                    <span className="capitalize">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold mb-2">Nevoi piele</p>
              <div className="space-y-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
                {allConcerns.map((concern) => (
                  <label key={concern} className="flex items-center gap-2">
                    <input type="checkbox" checked={Boolean(concernFilters[concern])} onChange={(e) => setConcernFilters((prev) => ({ ...prev, [concern]: e.target.checked }))} />
                    <span>{concern}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold mb-2">Buget</p>
              <div className="space-y-2">
                <input
                  type="range"
                  min={60}
                  max={220}
                  step={5}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="custom-range"
                  style={{ ['--range-progress' as string]: `${budgetProgress}%` }}
                />
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>60 lei</span>
                  <span className="font-semibold text-[var(--text)]">Max: {maxBudget} lei</span>
                  <span>220 lei</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
        {filtered.map((product) => (
          <article key={product.id} className="card overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col">
            <Link href={`/shop/${product.id}`} className="block">
              <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
            </Link>
            <div className="p-3 md:p-5 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="pill">{product.tag}</span>
                <button
                  className="text-sm"
                  onClick={() => setFavorites((prev) => ({ ...prev, [product.id]: !prev[product.id] }))}
                >
                  {favorites[product.id] ? 'Favorit activ' : 'Marchează favorit'}
                </button>
              </div>
              <h3 className="mt-2 md:mt-3 text-base md:text-xl font-semibold leading-snug">{product.name}</h3>
              <div className="text-muted mt-2 relative h-14 md:h-16 overflow-hidden">
                <p>{product.shortDesc}</p>
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--card)] via-[color-mix(in_oklab,var(--card)_92%,transparent)] to-transparent" />
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
                <span className="pill">{product.brand}</span>
                <span className="pill capitalize">{product.type}</span>
                <span className="pill">{product.formatMl} ml</span>
              </div>
              <p className="text-[11px] md:text-xs text-muted mt-2">Potrivit pentru: {product.concerns.join(', ')}</p>

              <p className="mt-4 font-semibold">{formatPrice(product.price)}</p>
              <div className="mt-auto pt-4 flex justify-end">
                <Link href={`/shop/${product.id}`} className="inline-flex items-center rounded-full border border-[var(--accent)] px-3 py-1.5 text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors">
                  Vezi produsul
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-6 mt-8 text-center text-muted">Nu există produse pentru filtrele selectate.</div>
      ) : null}
    </>
  );
}
