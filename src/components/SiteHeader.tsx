import Link from "next/link";
import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/logo-blush-by-lamims.jpg"
            alt="Blush by Lamims"
            width={44}
            height={44}
            className="h-10 w-10 object-contain md:h-11 md:w-11"
            priority
          />
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-playfair)] text-base tracking-tight text-ink md:text-lg">
              Blush by Lamims
            </span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-muted">
              Independent concept · 2026
            </span>
          </div>
        </Link>
        <nav className="flex items-center gap-5 text-sm md:gap-7">
          <Link
            href="/collection"
            className="text-muted transition-colors hover:text-ink"
          >
            Collection
          </Link>
          <Link
            href="/about"
            className="hidden text-muted transition-colors hover:text-ink sm:inline"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
