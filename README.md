# Shahi Kashmir Tour & Travels — Website

Next.js 15 (App Router) + Sanity CMS, deployed on Vercel. Booking requests go to WhatsApp.

The site works **straight away without Sanity**: all content lives in `/content/*.json`.
When you connect a Sanity project, the client edits everything at **`/studio`** and changes appear on the site within about a minute.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional until you connect Sanity
npm run dev                  # http://localhost:3000
```

## Pages

| URL | What it is |
|---|---|
| `/` | Home: hero, how booking works, packages + filters, trip finder, destinations, seasons, FAQ, contact |
| `/packages` | All packages with filters and the trip finder |
| `/packages/[slug]` | Package page: route, day-by-day plan, inclusions, and the **booking panel** (date, travellers, hotel type, live total → WhatsApp) |
| `/destinations`, `/destinations/[slug]` | Travel guide per place + packages that visit it |
| `/about`, `/contact` | Company story; contact options, map, quick enquiry form |
| `/policies/terms`, `/privacy`, `/cancellation` | Policy pages |
| `/studio` | Sanity admin panel (once connected) |
| `/sitemap.xml`, `/robots.txt` | Generated automatically |

SEO: every page has its own title/description, packages carry `TouristTrip` structured data, and the home page has `TravelAgency` data.

## Connect Sanity (admin panel)

1. Create a project at https://www.sanity.io/manage (free plan is fine). Note the **Project ID**.
2. In the project, under **API → CORS origins**, add `http://localhost:3000` and your live domain (tick "Allow credentials").
3. Put the Project ID in `.env.local` (and later in Vercel):
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
4. Copy all current content into Sanity, so the admin panel starts filled in:
   create a token under **API → Tokens** (Editor), add it as `SANITY_API_WRITE_TOKEN` in `.env.local`, then run
   ```bash
   npm run seed
   ```
   Remove the token from `.env.local` afterwards; the site never needs it.
5. Open http://localhost:3000/studio and sign in.

What the client can edit in the admin panel:
- **Site settings**: phone, WhatsApp number, email, address, what's included / not included, hotel types and their price multipliers
- **Tour packages**: photo, prices (Standard, plus optional fixed Deluxe/Premium), route, day-by-day plan, filters, label
- **Destinations**, **FAQs**, **Policy pages**
- **Guest reviews**: the reviews section only appears once real reviews are added (nothing is made up)

Photos: if a package or destination has no photo, the built-in illustration is shown instead.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On https://vercel.com → **Add New Project** → import the repo (framework is detected automatically).
3. Add environment variables: `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.shahikashmirtours.com`), and once Sanity is ready `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
4. Deploy, then add the client's domain under **Settings → Domains**.

## Before going live — checklist

- [ ] Real WhatsApp number, phone, email and address (`content/settings.json` or Sanity → Site settings)
- [ ] Registration number (or remove it)
- [ ] Confirm package prices and itineraries with the client
- [ ] Real cancellation policy and terms (currently placeholders)
- [ ] About page story (`app/(site)/about/page.tsx`) — currently placeholder copy
- [ ] Real photos for packages and destinations (upload in Sanity)
- [ ] Real guest reviews (Sanity → Guest reviews)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the live domain

## Where things are

```
app/(site)/        pages (home, packages, destinations, about, contact, policies)
app/studio/        embedded Sanity Studio
components/        UI: BookingPanel, PackageGrid, TripFinder, ContactForm, Nav, ...
content/*.json     built-in content (also used by `npm run seed`)
lib/content.ts     reads content from Sanity, falls back to /content
lib/format.ts      prices, hotel-type pricing, WhatsApp links
lib/art.ts         SVG illustrations used when no photo is uploaded
sanity/            Sanity client, queries and schemas
app/globals.css    all styles (colours and fonts at the top)
```

## Photos, video and map

- **Photos**: demo photos come from Unsplash (free under the Unsplash License) and are set in `lib/photos.ts` and the `photo` field of `content/*.json`. Replace them with the client's own photos — upload in Sanity, or put files in `public/images/` and reference them as `/images/your-file.jpg`.
- **Hero video**: two Pexels clips (free under the Pexels License), defined in `VIDEO` in `lib/photos.ts` — a landscape clip for desktop and a vertical clip for phones. They are hot-linked for the demo. For production, download the files, put them in `public/video/`, and point `VIDEO` at `/video/...`, or use the client's own drone footage. The video is skipped for "reduce motion" users and on data-saver connections (the poster image shows instead).
- **Kashmir map outline**: `lib/kashmirMap.ts` holds the outline of Jammu & Kashmir and Ladakh as on the official map of India, generated from DataMeet's Survey of India–based boundaries (github.com/datameet/maps, CC BY 2.5 India). Don't redraw it by hand — maps of India published in India must follow the official boundary.

## Booking & planning features

| Feature | Where | Edit in |
|---|---|---|
| Free-quote planner (destination, leaving from, fixed/flexible date, days, travellers → WhatsApp) | Home, under the hero | `settings.leavingFrom` |
| Journeys browser — type tabs, filters (length, budget, destinations, month) with live counts, sort, pagination, shareable URLs, mobile filter drawer | `/packages` | package `tags`, `months`, `price`, `stops` |
| Package page — key takeaways, itinerary at a glance with km, where you stay (per night), day table, package FAQs (Google FAQ markup), price box (valid-until, 24h confirmation, deposit), complimentary offer, price promise, save & share, help card, recently viewed | `/packages/[slug]` | package `takeaways`, `stays`, `itinerary.km/stay`, `faqs`, `validUntil`, `wasPrice`; settings `depositPercent`, `confirmHours`, `welcomeOffer`, `priceGuarantee` |
| Group tours with fixed departures and seats left | `/group-tours` | `content/groups.json` / Sanity "Group tours" |
| Travel guide (6 articles) | `/travel-guide` | `content/articles.json` / Sanity "Travel guide" |
| My trip essentials | `/trip-essentials` | `content/essentials.json` |
| Pay online (bank + UPI) | `/pay-online` | settings `bank`, `upi` |
| My trips — saved journeys (♥), quote requests, recently viewed. Stored only in the visitor's browser | `/my-trips` | — |
| Why travel with us + trust badges, 14 FAQs with Google FAQ markup | Home | settings `trust`, FAQs |

**Must be replaced with the client's real information before launch:** bank details, UPI ID, registration number,
group-tour dates and seats left (keep "seats left" accurate — it is shown to customers), package prices and
"valid until" dates, the price-promise wording (only if the client will honour it), and the deposit %.
`wasPrice` (struck-through price) is empty on purpose: only fill it for a genuine reduction.
