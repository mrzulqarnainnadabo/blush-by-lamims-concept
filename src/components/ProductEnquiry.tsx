"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { formatNGN } from "@/lib/format";

export function ProductEnquiry({ product }: { product: Product }) {
  const [colour, setColour] = useState(product.colours[0] ?? "");
  const [plusSize, setPlusSize] = useState(false);
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);
  const [sizeNote, setSizeNote] = useState("");
  const [name, setName] = useState("");

  const total = useMemo(() => {
    const accessoryTotal = product.accessories
      .filter((item) => selectedAccessories.includes(item.name))
      .reduce((sum, item) => sum + item.price_ngn, 0);
    return product.price_ngn + (plusSize ? (product.plus_size_surcharge_ngn ?? 0) : 0) + accessoryTotal;
  }, [product, plusSize, selectedAccessories]);

  const toggleAccessory = (accessoryName: string) => {
    setSelectedAccessories((current) =>
      current.includes(accessoryName)
        ? current.filter((name) => name !== accessoryName)
        : [...current, accessoryName]
    );
  };

  const message = [
    "Hello, I would like to enquire about " + product.product_name + ".",
    "Instagram caption price: " + formatNGN(product.price_ngn),
    "Colour: " + colour,
    "Plus-size surcharge: " + (plusSize ? "Please confirm my eligibility and final amount" : "Not selected"),
    "Accessories to discuss: " + (selectedAccessories.length ? selectedAccessories.join(", ") : "None selected"),
    "Size / fit note: " + (sizeNote || "To be discussed"),
    "Name: " + (name || "Not provided"),
    "Selection estimate before brand confirmation: " + formatNGN(total),
    "Please confirm availability, sizing, accessory inclusion and final price."
  ].join("\n");

  const emailHref =
    "mailto:orders@blushbylamims.ng?subject=" +
    encodeURIComponent("Enquiry — " + product.product_name) +
    "&body=" + encodeURIComponent(message);

  return (
    <section className="border-t border-border pt-7">
      <p className="eyebrow">A considered enquiry</p>
      <h2 className="mt-2 font-serif text-3xl">Make it yours.</h2>

      <fieldset className="mt-7">
        <legend className="text-[10px] uppercase tracking-[.18em] text-muted">Choose a colour</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.colours.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={colour === item}
              onClick={() => setColour(item)}
              className={"border px-4 py-2.5 text-xs capitalize transition-colors " + (colour === item ? "border-ink bg-ink text-white" : "border-border bg-surface hover:border-ink")}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      {product.plus_size_surcharge_ngn !== null && (
        <label className="mt-7 flex items-start gap-3 border-y border-border py-4 text-sm">
          <input
            type="checkbox"
            checked={plusSize}
            onChange={(event) => setPlusSize(event.target.checked)}
            className="mt-1 accent-[#765347]"
          />
          <span>
            My size may fall within the caption&apos;s plus-size surcharge range
            <span className="mt-1 block text-xs leading-5 text-muted">
              +{formatNGN(product.plus_size_surcharge_ngn)} for sizes 18UK / 16US and above, as stated in the Instagram caption. Please confirm sizing with the brand.
            </span>
          </span>
        </label>
      )}

      {product.accessories.length > 0 && (
        <fieldset className="mt-7">
          <legend className="text-[10px] uppercase tracking-[.18em] text-muted">Accessories mentioned in the caption</legend>
          <div className="mt-3 divide-y divide-border border-y border-border">
            {product.accessories.map((item) => (
              <label key={item.name} className="flex items-center justify-between gap-4 py-4 text-sm">
                <span>
                  <span className="block">{item.name}</span>
                  <span className="mt-1 block text-xs text-muted">
                    {formatNGN(item.price_ngn)} · {item.optional === true ? "Caption describes this as optional" : "Whether this is included or required is unconfirmed"}
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={selectedAccessories.includes(item.name)}
                  onChange={() => toggleAccessory(item.name)}
                  aria-label={"Include " + item.name + " in enquiry"}
                  className="h-4 w-4 accent-[#765347]"
                />
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <label className="mt-7 block text-[10px] uppercase tracking-[.18em] text-muted">Size or fit note</label>
      <input
        value={sizeNote}
        onChange={(event) => setSizeNote(event.target.value)}
        placeholder="Your usual size or a fit question"
        className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm"
      />

      <label className="mt-5 block text-[10px] uppercase tracking-[.18em] text-muted">Your name · optional</label>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Name"
        className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm"
      />

      <div className="mt-7 flex items-end justify-between gap-4 border-y border-border py-5">
        <div>
          <p className="text-[10px] uppercase tracking-[.16em] text-muted">Selection estimate</p>
          <p className="mt-1 font-serif text-2xl">{formatNGN(total)}</p>
        </div>
        <p className="max-w-[175px] text-right text-[10px] leading-relaxed text-muted">
          Based on selected caption-listed items only. Not a quote or order total.
        </p>
      </div>

      <a
        href={emailHref}
        className="mt-5 block bg-ink px-6 py-4 text-center text-[10px] uppercase tracking-[.2em] text-white transition-colors hover:bg-accent"
      >
        Prepare email enquiry ↗
      </a>
      <p className="mt-3 text-center text-[10px] leading-5 text-muted">
        Your email app opens with the details above. Nothing is sent automatically.
      </p>
    </section>
  );
}
