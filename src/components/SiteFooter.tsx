import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="mb-8 rounded-sm border border-border bg-blush/30 px-5 py-4 text-sm leading-relaxed text-ink">
          <p className="font-medium">Independent concept only</p>
          <p className="mt-1 text-muted">
            This is a private design and research concept. It is{" "}
            <strong>not</strong> an official Blush by Lamims store, website, or
            authorised sales channel. No payment processing is available. All
            product information was extracted from publicly accessible Instagram
            captions for educational and design exploration purposes.
          </p>
        </div>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-lg">
              Whispers of Summer 2026
            </p>
            <p className="mt-1 text-sm text-muted">Independent editorial concept</p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-muted">
            <Link href="/collection" className="hover:text-ink">View collection</Link>
            <Link href="/about" className="hover:text-ink">About this concept</Link>
            <a href="https://www.instagram.com/blush_by_lamims/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              Original Instagram source
            </a>
          </div>
        </div>
        <p className="mt-10 text-xs text-muted">
          Source data extracted 4 Dec 2026 from public Instagram captions.
          Photography placeholders only — original product media was not downloaded.
        </p>
      </div>
    </footer>
  );
}
