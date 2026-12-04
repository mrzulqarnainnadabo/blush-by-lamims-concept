import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="mb-10 border border-border bg-blush/25 px-5 py-5 text-sm leading-relaxed text-ink">
          <p className="font-medium">Independent editorial concept</p>
          <p className="mt-1 text-muted">
            This is an independent design study, not an official Blush by Lamims website, store or authorised sales channel. It does not process orders or payments. Product prices are transcribed from the collection&apos;s Instagram captions; please confirm all details directly with the brand.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl">Whispers of Summer</p>
            <p className="mt-2 text-[10px] uppercase tracking-[.18em] text-muted">An independent editorial study · 2026</p>
          </div>

          <div>
            <p className="eyebrow">Explore</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-muted">
              <Link href="/collection" className="hover:text-ink">The collection</Link>
              <Link href="/about" className="hover:text-ink">About this concept</Link>
              <a href="https://www.instagram.com/blush_by_lamims/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">Instagram campaign source ↗</a>
              <a href="https://blushbylamims.ng/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">Official brand website ↗</a>
            </div>
          </div>

          <div>
            <p className="eyebrow">Official brand contact</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-muted">
              <a href="tel:+2348151111177" className="hover:text-ink">+234 815 111 1177</a>
              <a href="tel:+2349160228878" className="hover:text-ink">+234 916 022 8878</a>
              <a href="mailto:orders@blushbylamims.ng" className="hover:text-ink">orders@blushbylamims.ng</a>
              <a href="mailto:officialblushbylamims@gmail.com" className="hover:text-ink">officialblushbylamims@gmail.com</a>
              <p className="max-w-xs leading-6">Uche Secondus Street, Wuye, Abuja, Nigeria. After Wuye Police Station, opposite Boya Plaza, La Primera Residence.</p>
              <a href="https://blushbylamims.ng/contact/" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[.16em] underline underline-offset-4">Official contact page ↗</a>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-border pt-5 text-[10px] leading-5 text-muted">
          Product details and prices: supplied Instagram caption research, 4 December 2026. Contact details: official brand website. This concept is not an official ordering channel.
        </p>
      </div>
    </footer>
  );
}
