import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="eyebrow">Project note</p>
      <h1 className="mt-5 font-serif text-5xl leading-tight md:text-7xl">A study in considered presentation.</h1>
      <div className="mt-10 space-y-6 text-sm leading-7 text-muted">
        <p>This is an independent, non-commercial design concept exploring how the publicly captioned details of the Whispers of Summer collection can be organised into a more considered editorial browsing experience.</p>
        <p><strong className="text-ink">It is not an official Blush by Lamims website, store, sales channel or endorsement.</strong> This concept does not process orders or payments.</p>
        <p>Product names, caption-listed prices, colour descriptions, materials and accessory details are transcribed from the Instagram campaign posts supplied for this project. The linked Instagram post is the source for each look&apos;s listed price.</p>
        <p>Brand contact information shown in the footer is taken from the official Blush by Lamims website. It is presented as the brand&apos;s own contact information, not as contact details for this concept.</p>
        <p>Campaign photography has not yet been integrated. The current image areas are clearly labelled rather than presenting unrelated imagery as the brand&apos;s garments. Stock, availability and delivery terms are not inferred.</p>
        <p>The enquiry builder prepares an email using the official orders address. It does not submit an order, confirm availability or process payment. The brand must confirm the final details.</p>
      </div>
      <div className="mt-12 border-t border-border pt-7">
        <Link href="/collection" className="text-xs uppercase tracking-widest underline underline-offset-4">Return to the collection ↗</Link>
      </div>
    </div>
  );
}
