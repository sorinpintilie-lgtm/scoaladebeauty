'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Product } from '@/data/products';
import { formatPrice } from '@/lib/format';

type SimilarProductsCarouselProps = {
  products: Product[];
};

export default function SimilarProductsCarousel({ products }: SimilarProductsCarouselProps) {
  const [start, setStart] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const safeProducts = useMemo(() => {
    if (products.length === 0) return [];
    if (products.length >= 6) return products;
    const repeated: Product[] = [];
    while (repeated.length < 6) repeated.push(...products);
    return repeated.slice(0, 6);
  }, [products]);

  const visible = useMemo(() => {
    if (safeProducts.length === 0) return [];
    const size = Math.min(4, safeProducts.length);
    return Array.from({ length: size }, (_, i) => safeProducts[(start + i) % safeProducts.length]);
  }, [safeProducts, start]);

  if (safeProducts.length === 0) return null;

  const slide = (nextDirection: 'left' | 'right') => {
    if (isAnimating) return;
    setDirection(nextDirection);
    setIsAnimating(true);

    window.setTimeout(() => {
      setStart((prev) =>
        nextDirection === 'right'
          ? (prev + 1) % safeProducts.length
          : (prev - 1 + safeProducts.length) % safeProducts.length,
      );
      setIsAnimating(false);
    }, 220);
  };

  return (
    <div className="card p-5 md:p-6 overflow-hidden">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-serif text-2xl">Produse similare</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => slide('left')}
            className="h-9 w-9 rounded-full border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
            aria-label="Produse anterioare"
          >
            ←
          </button>
          <button
            onClick={() => slide('right')}
            className="h-9 w-9 rounded-full border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
            aria-label="Produse următoare"
          >
            →
          </button>
        </div>
      </div>

      <div
        className={`mt-4 grid sm:grid-cols-2 xl:grid-cols-4 gap-4 transition-all duration-200 ease-out ${
          isAnimating
            ? direction === 'right'
              ? '-translate-x-3 opacity-70'
              : 'translate-x-3 opacity-70'
            : 'translate-x-0 opacity-100'
        }`}
      >
        {visible.map((item, index) => (
          <Link key={`${item.id}-${index}`} href={`/shop/${item.id}`} className="card p-3 hover:shadow-lg transition-shadow">
            <img src={item.image} alt={item.name} className="w-full h-36 rounded-xl object-cover" />
            <p className="font-semibold mt-3 line-clamp-1">{item.name}</p>
            <p className="text-xs text-muted mt-1">{item.brand} • {item.formatMl} ml</p>
            <p className="text-sm font-semibold mt-2">{formatPrice(item.price)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

