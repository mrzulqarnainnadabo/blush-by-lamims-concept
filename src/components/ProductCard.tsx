import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatNGN } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={"/collection/" + product.id} className="product-card group block">
      <div className="image-placeholder relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-transform duration-700 group-hover:scale-[1.03]">
          <span className="font-serif text-6xl text-[#a18c7e]/70">{String(product.look_number).padStart(2, "0")}</span>
          <span className="mt-3 text-[9px] uppercase tracking-[.24em] text-[#756b63]">Campaign image pending</span>
          <span className="mt-5 border-b border-[#756b63]/50 pb-1 text-[9px] uppercase tracking-[.16em] text-[#756b63]">Open original post ↗</span>
        </div>
        <span className="absolute left-4 top-4 text-[9px] uppercase tracking-[.18em] text-[#756b63]">Look {String(product.look_number).padStart(2, "0")}</span>
      </div>
      <div className="flex items-start justify-between gap-3 py-4">
        <div>
          <h3 className="font-serif text-xl leading-tight transition-colors group-hover:text-accent">{product.product_name}</h3>
          <p className="mt-1 text-xs text-muted">{product.category}</p>
        </div>
        <p className="whitespace-nowrap text-sm">{formatNGN(product.price_ngn)}</p>
      </div>
    </Link>
  );
}
