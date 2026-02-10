import Link from 'next/link';

export default function CartPage() {
  return (
    <section className="section-main">
      <div className="container-main text-center">
        <h1 className="font-serif text-4xl">Coșul tău</h1>
        <p className="text-muted mt-3">Adaugă produse din shop pentru a continua.</p>
        <Link href="/shop" className="btn-primary inline-block mt-6">Vezi produse</Link>
      </div>
    </section>
  );
}

