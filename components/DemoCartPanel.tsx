'use client';

import { useMemo, useState } from 'react';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/format';

export default function DemoCartPanel() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [voucher, setVoucher] = useState('');

  const subtotal = useMemo(
    () => products.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0),
    [cart],
  );

  const discount = voucher.trim().toUpperCase() === 'BEAUTY10' ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(subtotal - discount, 0);

  return (
    <article className="card p-6 mt-8">
      <h2 className="font-serif text-2xl">Coș interactiv</h2>
      <p className="text-muted mt-2">Adaugi produse, aplici voucher și vezi totalul instant.</p>

      <div className="mt-5 grid md:grid-cols-3 gap-3">
        {products.map((p) => (
          <button
            key={p.id}
            className="btn-secondary !rounded-xl !py-3"
            onClick={() => setCart((prev) => ({ ...prev, [p.id]: (prev[p.id] || 0) + 1 }))}
          >
            + {p.name}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-2 text-sm text-muted">
        {products.map((p) => (
          <p key={p.id}>
            {p.name}: <strong>{cart[p.id] || 0} buc</strong>
          </p>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 items-center">
        <input
          value={voucher}
          onChange={(e) => setVoucher(e.target.value)}
          placeholder="Voucher: BEAUTY10"
          className="border border-subtle rounded-xl px-3 py-2 bg-transparent"
        />
        <button className="btn-secondary" onClick={() => setCart({})}>Golește coșul</button>
      </div>

      <div className="mt-6 text-sm">
        <p>Subtotal: <strong>{formatPrice(subtotal)}</strong></p>
        <p>Discount: <strong>-{formatPrice(discount)}</strong></p>
        <p className="text-lg mt-1">Total: <strong>{formatPrice(total)}</strong></p>
      </div>
    </article>
  );
}
