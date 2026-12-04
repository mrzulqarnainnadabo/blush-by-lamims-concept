import { getAllProducts } from "@/lib/catalogue";
import { ProductCard } from "@/components/ProductCard";

export default function CollectionPage() {
  const products = getAllProducts();
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-20">
      <p className="eyebrow">Whispers of Summer · 2026</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-8">
        <h1 className="font-serif text-5xl md:text-7xl">The collection.</h1>
        <p className="max-w-xs text-xs leading-6 text-muted">Twelve looks, presented with their Instagram caption-listed prices. Open any look to explore its details and original source posts.</p>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-7 md:gap-y-14">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
