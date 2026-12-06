# Lumen Salon — sample template

A salon website rebuilt as a real Next.js app with its own design system.

## Design system
- **Type:** Fraunces (serif display, italic accents) for headings, Outfit for body, Cairo for Arabic.
- **Palette:** warm ivory `#fbf8f3`, deep plum `#45273a`, sage `#dfe5d8`. No gradients.
- **Shape:** 20px rounded cards, pill buttons, one arched hero image (160px top radius), circular portraits.
- **Layout:** split nav around a centred wordmark; asymmetric hero with a floating booking card; services as a price list with rules rather than a card grid; sage and plum full-width bands.
- **Motion:** card lift and soft shadow on hover only.

## Stack
- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript, no UI library.
- `/en` and `/ar` real routes; RTL via logical properties.
- Theme: `dark` class on `<html>`, persisted as `lumen-theme`, `?theme=dark` supported for screenshots.
- Static-exportable with `NEXT_OUTPUT=export`; no server actions, no runtime writes.

## Pages
Home, services (price list + FAQ), six service pages, team, gallery, booking form, visit/contact, credits, each in English and Arabic.

## Local
```
npm install
npm run dev
```

All copy lives in `lib/content.ts` as bilingual pairs. Salon, stylists, prices and reviews are fictional; photographs are openly licensed and typefaces are SIL OFL.
