## Property Detail — Horizontal Top Row

Restructure the top of `src/routes/property.$slug.tsx` so the **cover photo**, **key details**, and **contact card** sit side-by-side in one horizontal row on desktop. All other sections (description, video, amenities, landmarks, map, documents) stay full-width below.

### New top layout (desktop ≥ lg)

```text
┌──────────────────┬──────────────────┬──────────────────┐
│  Cover photo     │  Title, location │  Interested?     │
│  (+ thumb strip  │  Price / Area /  │  Call / WhatsApp │
│   under it)      │  Type badges     │  Quick Inquiry   │
│  aspect 4/3      │  Status pill     │  form            │
└──────────────────┴──────────────────┴──────────────────┘
        Description / Video / Amenities / Map / Docs (full width)
```

- Grid: `grid lg:grid-cols-3 gap-6` for the top row (each column ~1fr).
- Mobile / tablet stacks vertically in the same order: photo → details → contact.
- Thumbnails move directly under the cover photo (horizontal strip, `grid-cols-4/5`) instead of beside it, so the photo column stays narrow.
- Details column: property type eyebrow, H1 title, location, status pill, and the 3-stat card (Deal Final Offer, Area, Type) — no other sections here.
- Contact column: same `Interested?` card content (Call / WhatsApp / View on Maps + `InquiryForm`), no longer `sticky` since it now lives in the top row.
- Below the top row, render Description, Video, Amenities, Nearby Landmarks, Location map, and Documents as full-width sections inside `max-w-7xl`.

### Technical notes

- Only `src/routes/property.$slug.tsx` changes; no schema, no other files.
- Remove the existing two outer grids (`lg:grid-cols-[2fr_1fr]` gallery grid and `lg:grid-cols-[2fr_1fr]` body grid). Replace with one `lg:grid-cols-3` top row + a stacked sections block.
- Keep `min-w-0` on the middle text column and `truncate` on the H1 so long titles don't overflow.
- Drop `lg:sticky lg:top-24` from the aside.
- No changes to data fetching, InquiryForm, or types.
