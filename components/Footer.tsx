export default function Footer() {
  return (
    <footer className="mt-20 border-t border-subtle bg-[color-mix(in_oklab,var(--card)_98%,transparent)]">
      <div className="container-main py-10">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
          <div>
            <img
              src="/logo_v2_scoala_de_beauty.png"
              alt="Școala de Beauty logo"
              className="h-[84px] w-auto object-contain"
            />
            <p className="text-muted mt-3 max-w-xl">
              Educație premium pentru cosmeticieni: lecții video aplicate, protocoale clare și recomandări profesionale pentru rezultate vizibile.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-semibold">Navigare</p>
              <ul className="mt-3 space-y-2 text-muted">
                <li><a href="/academy">Academy</a></li>
                <li><a href="/shop">Shop</a></li>
                <li><a href="/resurse">Resurse</a></li>
                <li><a href="/abonamente">Abonamente</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold">Comunitate</p>
              <ul className="mt-3 space-y-2 text-muted">
                <li>Suport pentru cursanți</li>
                <li>Ghiduri actualizate lunar</li>
                <li>Recomandări personalizate</li>
                <li>by Gabriel Gheorghiță</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-subtle text-sm text-muted flex flex-col md:flex-row justify-between gap-2">
          <p>© 2026 Școala de Beauty. Toate drepturile rezervate.</p>
          <div className="flex items-center gap-2">
            <span>crafted in the clouds by</span>
            <a href="https://sky.ro" target="_blank" rel="noreferrer" className="inline-flex items-center">
              <img src="/skyro-logo.png" alt="sky.ro" className="h-5 w-auto object-contain" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

