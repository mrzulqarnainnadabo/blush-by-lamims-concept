import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Blush by Lamims — Whispers of Summer concept home">
          <Image
            src="https://blushbylamims.ng/wp-content/uploads/2024/11/LOGO-2.png"
            alt="Blush by Lamims"
            width={120}
            height={56}
            unoptimized
            className="h-9 w-auto max-w-[104px] object-contain sm:h-10 sm:max-w-[120px]"
          />
          <span className="min-w-0 border-l border-border pl-3">
            <span className="block truncate font-serif text-base tracking-tight sm:text-lg">Whispers of Summer</span>
            <span className="mt-0.5 block text-[8px] uppercase tracking-[.18em] text-muted sm:text-[9px]">Independent concept · 2026</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-4 text-[9px] uppercase tracking-[.14em] sm:gap-7 sm:text-[10px]">
          <Link href="/collection" className="transition-colors hover:text-accent">Collection</Link>
          <Link href="/about" className="transition-colors hover:text-accent">About</Link>
        </nav>
      </div>
    </header>
  );
}
