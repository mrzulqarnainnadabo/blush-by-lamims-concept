import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="mb-8 rounded-sm border border-border bg-blush/25 px-5 py-4 text-sm leading-relaxed text-ink">
          <p className="font-medium">Independent concept only</p>
          <p className="mt-1 text-muted">
            This is a private design and research concept. It is{" "}
            <strong>not</strong> an official Blush by Lamims store, website, or
            authorised sales channel. No payment processing is available. Product
            information was extracted from publicly accessible Instagram captions
            for educational and design exploration purposes.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-4">
            <Image
              src="/logo-blush-by-lamims.jpg"
              alt="Blush by Lamims"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="font-[family-name:var(--font-playfair)] text-lg">
                Blush by Lamims
              </p>
              <p className="mt-1 text-sm text-muted">
                Whispers of Summer 2026 · Independent editorial concept
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm text-muted">
            <Link href="/collection" className="hover:text-ink">
              View collection
            </Link>
            <Link href="/about" className="hover:text-ink">
              About this concept
            </Link>
            <a
              href="https://www.instagram.com/blush_by_lamims/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              Instagram source
            </a>
            <a
              href="https://blushbylamims.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              Official website (brand)
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          <p>
            Brand contact (from official site): orders@blushbylamims.ng · +234
            815 111 1177 · Uche Secondus Street, Wuye, Abuja
          </p>
          <p className="mt-2">
            Source data extracted 4 Dec 2026 from public Instagram captions.
            Photography placeholders only — original product media could not be
            downloaded under platform restrictions. Logo supplied by project
            owner for concept use.
          </p>
        </div>
      </div>
    </footer>
  );
}
