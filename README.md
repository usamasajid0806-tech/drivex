# DriveX — Vehicle Rental System

A full-stack vehicle rental web application built with Next.js 15, TypeScript, and Tailwind CSS. Deployable on Vercel for free.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, search, featured vehicles |
| `/vehicles` | Full fleet listing with filters (category, price, fuel, seats) |
| `/vehicles/[id]` | Vehicle detail page with specs and booking CTA |
| `/booking?vehicleId=X` | 4-step booking wizard (dates → add-ons → driver info → payment) |
| `/dashboard` | Customer booking history and stats |
| `/admin` | Admin panel: fleet, bookings, customers overview |

## Features

- **Browse & Filter** — filter by category, price range, transmission, fuel type, seat count
- **Booking Wizard** — multi-step flow with live price calculation
- **Promo Codes** — try `SAVE10`, `WELCOME20`, or `VIP15` at checkout
- **Admin Panel** — fleet management, booking table, customer list
- **Dark UI** — custom design system with gold accent

## Deploy to Vercel

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial commit"
gh repo create drivex --public --push

# 2. Go to vercel.com → Import your repo → Deploy
# No environment variables needed — all data is mock/in-memory
```

Or use Vercel CLI:
```bash
npx vercel --prod
```

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + inline CSS variables
- **Icons**: Lucide React
- **Data**: Mock data (no database needed for demo)
- **Deployment**: Vercel (free tier)
