# Whispers of Summer 2026 — Independent Concept Storefront

An independent, clearly labelled **concept** storefront for the Whispers of Summer 2026 collection.

**This is not an official Blush by Lamims store.**

## Source of truth

Product data comes exclusively from the research handoff:

- `src/data/catalogue.json` (derived from Instagram caption extraction)

No data was taken from any inactive brand website. No prices, sizes, stock or delivery information were invented.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Mobile-first editorial design

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build
npm run start
```

## Features

- Editorial landing page
- Full 12-product collection listing
- Product detail pages with colour selection
- Transparent accessory pricing (optional / unconfirmed handling)
- Plus-size surcharge only where evidenced (Looks 1–8)
- Customer size note (enquiry only — no invented size chart)
- WhatsApp enquiry handoff with pre-filled summary
- Clear independent-concept disclaimers throughout
- Image placeholders + original Instagram source links (no fake product photography)

## Data integrity notes

- Plus-size surcharge ₦30,000 applies only to Looks 1–8.
- Cap ₦45,000 appears only on Looks 10 and 11.
- Accessory optionality for Looks 9–12 is treated as **unconfirmed**.
- Standard size range, stock and delivery are unknown and never asserted.

## Limitations

- Original high-resolution product photography was not available under Instagram restrictions. Placeholders are intentional.
- WhatsApp link opens a generic compose window; a specific business number is not assumed.
- No payment, cart, or fulfilment logic.

## License

Private concept work. Not for commercial use as an official brand channel.
