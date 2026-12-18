# STL SuperBox

Website for STL SuperBox, a St. Louis reseller of SuperBox streaming boxes. Customers can compare models, buy online (ship to me, local pickup, or delivery + installation), book an install appointment, and send a message.

Built with Next.js (App Router), TypeScript, Tailwind CSS, [shadcn/ui](https://ui.shadcn.com) and Stripe Checkout.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in keys when you have them
npm run dev                   # http://localhost:3000
```

The site works without any keys: bookings, pay-in-person orders and contact messages are printed in the server console, and checkout shows a "call us to order" message.

## Before launch: fill in the placeholders

| What | Where |
| --- | --- |
| Phone, email, hours, pickup location, shipping days | `src/lib/site.ts` |
| Model prices, shipping fee, install fee (in cents) | `src/lib/products.ts` |
| Install time windows, closed days, how far ahead people can book | `src/lib/schedule.ts` |
| FAQ answers (internet speed, warranty) | `src/components/sections/faq.tsx` |
| Product photos | add to `public/` and replace the grey boxes in `hero.tsx` and `models.tsx` |

Search the code for `TODO(owner)` or `[` placeholders to find them all. Online checkout stays off until every price in an order is set.

## Environment variables

See `.env.example`.

- `STRIPE_SECRET_KEY`: turns on card / Apple Pay / Google Pay checkout. Start with a test key (`sk_test_...`). Paid orders show up in the Stripe dashboard with the fulfillment choice and install date in the metadata, and Stripe collects the shipping or install address.
- `RESEND_API_KEY` + `NOTIFY_EMAIL` (+ `NOTIFY_FROM`): email the owner for install bookings, pay-in-person orders and contact messages.
- `NEXT_PUBLIC_SITE_URL`: the live URL, used for Stripe return links.

## How it's organized

- `src/app/page.tsx`: the one-page site (hero, features, models & pricing, how it works, installation booking, FAQ, contact).
- `src/components/cart/`: cart state (saved in the browser) and the slide-out cart with fulfillment choice and install date picker.
- `src/app/api/checkout`: creates a Stripe Checkout session. Prices always come from the server.
- `src/app/api/reserve`: "Reserve now, pay in person" orders for pickup or install.
- `src/app/api/booking`, `src/app/api/contact`: form submissions.
- `src/components/ui/`: shadcn/ui components.

## Deploy

The easiest host is [Vercel](https://vercel.com/new): import this repo, add the environment variables, deploy.
