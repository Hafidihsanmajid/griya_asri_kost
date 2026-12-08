export function App() {
  return (
    <div className="min-h-screen bg-griya-bg text-griya-ink">
      <header className="border-b border-griya-border bg-griya-bg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <span className="font-heading text-lg font-semibold tracking-tight text-griya-ink">
            Griya Asri Residence
          </span>
          <a
            href="#kamar"
            className="rounded-sm bg-griya-emerald px-5 py-2.5 text-sm font-medium text-griya-bg transition-colors hover:bg-griya-accent"
          >
            Lihat Kamar
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium text-griya-emerald">
          Fondasi Frontend Siap — Fase 1
        </p>
        <h1 className="mt-3 max-w-2xl font-heading text-4xl font-semibold tracking-tight text-griya-ink sm:text-5xl">
          Hunian kos campur modern dengan pemesanan kamar langsung tanpa login.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-griya-muted">
          Konfigurasi Tailwind CSS, design tokens Griya Asri, serta pedoman
          estetika taste-skill telah terpasang pada aplikasi frontend.
        </p>
      </main>
    </div>
  );
}

export default App;
