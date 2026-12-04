import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProducts, getProductById } from "@/lib/catalogue";
import { formatNGN } from "@/lib/format";
import { ProductEnquiry } from "@/components/ProductEnquiry";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const sourceLinks: Array<[string, string]> = product.instagram_urls
    ? Object.entries(product.instagram_urls).filter((entry): entry is [string, string] => typeof entry[1] === "string")
    : [["primary_post", product.instagram_url]];

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-14">
      <Link href="/collection" className="text-[10px] uppercase tracking-[.18em] text-muted hover:text-ink">← All looks</Link>
      <div className="mt-7 grid gap-10 md:grid-cols-[1.05fr_.95fr] md:gap-16">
        <div className="image-placeholder relative aspect-[4/5] md:sticky md:top-28 md:h-[min(78vh,760px)] md:aspect-auto">
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <span className="font-serif text-8xl text-[#a18c7e]/65">{String(product.look_number).padStart(2, "0")}</span>
            <span className="mt-4 text-[9px] uppercase tracking-[.2em] text-[#756b63]">Campaign photograph not yet integrated</span>
            <a href={product.instagram_url} target="_blank" rel="noreferrer" className="mt-6 border-b border-[#756b63]/60 pb-1 text-[9px] uppercase tracking-[.18em] text-[#756b63]">View original Instagram post ↗</a>
          </div>
          <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-widest text-[#756b63]">Look {String(product.look_number).padStart(2, "0")}</span>
        </div>

        <div className="py-2">
          <p className="eyebrow">{product.category} · Look {String(product.look_number).padStart(2, "0")}</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.02] md:text-6xl">{product.product_name}</h1>
          <p className="mt-5 font-serif text-2xl">{formatNGN(product.price_ngn)}</p>
          <p className="mt-1 text-[9px] uppercase tracking-[.16em] text-muted">Instagram caption price</p>
          <p className="mt-7 text-sm leading-7 text-muted">{product.materials_and_design}</p>

          <div className="mt-8 border-y border-border py-5">
            <p className="eyebrow">Colour references in the caption</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colours.map((colour) => <span key={colour} className="border border-border px-3 py-2 text-xs capitalize">{colour}</span>)}
            </div>
          </div>

          <div className="mt-7 text-xs leading-6 text-muted">
            <p>The price above is transcribed from the linked Instagram campaign post. It is not a live stock or checkout confirmation.</p>
            {product.plus_size_surcharge_ngn !== null && <p className="mt-2">The caption also states a ₦30,000 surcharge for sizes 18UK / 16US and above.</p>}
          </div>

          <div className="mt-8"><ProductEnquiry product={product} /></div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
            {sourceLinks.map(([kind, url]) => (
              <a key={kind} href={url} target="_blank" rel="noreferrer" className="text-[10px] uppercase tracking-widest underline underline-offset-4">Original {kind.replaceAll("_", " ")} ↗</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
