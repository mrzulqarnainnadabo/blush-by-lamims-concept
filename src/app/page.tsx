import Link from "next/link";
import { getAllProducts } from "@/lib/catalogue";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  const products=getAllProducts();
  return <div>
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:px-8 md:py-24">
        <div className="relative z-10">
          <p className="eyebrow">An independent editorial study · 2026</p>
          <h1 className="mt-7 max-w-xl font-serif text-[clamp(3.4rem,10vw,7.5rem)] leading-[.88] tracking-[-.055em]">A season<br/><em className="font-normal text-[#9a776c]">in bloom.</em></h1>
          <p className="mt-8 max-w-md text-sm leading-7 text-muted">A considered digital exploration of Whispers of Summer — twelve looks, interpreted through the language of quiet luxury and modern occasion dressing.</p>
          <div className="mt-9 flex flex-wrap items-center gap-5"><Link href="/collection" className="bg-ink px-7 py-4 text-[10px] uppercase tracking-[.2em] text-white hover:bg-[#765347]">Explore the collection ↗</Link><span className="text-[10px] uppercase tracking-[.15em] text-muted">12 looks · 1 collection</span></div>
        </div>
        <div className="image-placeholder relative aspect-[4/5] md:aspect-[.86/1]">
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-serif text-[clamp(5rem,16vw,11rem)] leading-none text-[#a18c7e]/55">W/S</span>
            <span className="mt-5 text-[9px] uppercase tracking-[.32em] text-[#756b63]">Visual campaign imagery not supplied</span>
          </div>
          <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[.2em] text-[#756b63]">Whispers of Summer · 2026</span>
        </div>
      </div>
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#e8d5d0]/35 blur-3xl"/>
    </section>
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <div className="mb-10 flex items-end justify-between gap-5"><div><p className="eyebrow">The collection</p><h2 className="mt-3 font-serif text-4xl md:text-5xl">Twelve expressions.</h2></div><Link href="/collection" className="hidden text-xs uppercase tracking-widest underline underline-offset-4 sm:block">View all looks ↗</Link></div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-7 md:gap-y-12">{products.slice(0,6).map(p=><ProductCard key={p.id} product={p}/>)}</div>
      <div className="mt-12 text-center sm:hidden"><Link href="/collection" className="text-xs uppercase tracking-widest underline underline-offset-4">View all twelve looks ↗</Link></div>
    </section>
    <section className="bg-[#eee7df] px-5 py-16 text-center md:py-24"><p className="eyebrow">A note on this project</p><h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight md:text-5xl">An editorial concept, not an official store.</h2><p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted">This independent study organises publicly captioned collection details into a considered browsing experience. Product photography and official ordering information have not been supplied.</p><Link href="/about" className="mt-7 inline-block text-xs uppercase tracking-widest underline underline-offset-4">Read the project note ↗</Link></section>
  </div>;
}