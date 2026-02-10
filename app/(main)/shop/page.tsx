import { products } from '@/data/products';
import ShopCatalog from '@/components/ShopCatalog';

export default function ShopPage() {
  return (
    <section className="section-main">
      <div className="container-main">
        <h1 className="font-serif text-4xl">Produse</h1>
        <p className="text-muted mt-3">Produse recomandate în lecții, cu căutare și filtre pentru selecție rapidă.</p>

        <ShopCatalog products={products} />

        <section className="card p-6 mt-10">
          <h2 className="font-serif text-3xl">Nu se regăsește produsul potrivit?</h2>
          <p className="text-muted mt-3 max-w-3xl">
            Se transmite tipul de produse sau rezultatele urmărite, iar echipa pregătește un set personalizat pentru salon,
            împreună cu recomandări din lecțiile potrivite profilului clientelei.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/cont" className="btn-primary">Solicită recomandare personalizată</a>
            <a href="/academy" className="btn-secondary">Vezi lecțiile relevante</a>
          </div>
        </section>
      </div>
    </section>
  );
}

