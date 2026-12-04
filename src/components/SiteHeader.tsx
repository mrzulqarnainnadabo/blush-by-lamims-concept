import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="font-[family-name:var(--font-playfair)] text-lg tracking-tight text-ink md:text-xl">
            Whispers of Summer
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
            2026 Concept
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/collection" className="text-muted transition-colors hover:text-ink">
            Collection
          </Link>
          <Link href="/about" className="hidden text-muted transition-colors hover:text-ink sm:inline">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
