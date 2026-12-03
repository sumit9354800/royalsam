# Royal Sam Interior – Website

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide icons.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Before going live
1. **Set the domain** – add `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (Vercel → Project → Environment Variables, or `.env.local`).
   It feeds canonical URLs, Open Graph, the sitemap, robots.txt and the LocalBusiness schema.
2. **Deploy** – push to GitHub and import into Vercel (zero config), or run `npm run build && npm start` on any Node 18.18+ host.
3. **Submit** `https://your-domain.com/sitemap.xml` in Google Search Console.

## Editing content
Everything lives in **`lib/site.ts`**: phone/WhatsApp number, service areas, services, projects and process steps.

### Adding photographs (recommended)
The site currently uses the three supplied photographs. Service cards zoom into different details of them,
but **Bedroom, Wardrobe and Space Planning should get their own photos** as soon as they are available.
1. Put the file in `public/images/` (JPG, ~1600–2400px on the long side).
2. Register it in `photos` in `lib/site.ts` (src, width, height, alt text).
3. Point a service's `photo` at it (and remove `zoom`), or add a new entry to `projects`.
   The Projects page filters and lightbox update automatically; the Bedroom filter stops showing its placeholder once a Bedroom project exists.

## Enquiry form
The contact form validates the fields and opens WhatsApp with the enquiry pre-filled to +91 92679 76708 — no mail
server needed. To also store leads (email, Google Sheets, CRM), add a POST in `onSubmit` in `components/EnquiryForm.tsx`.

## Structure
```
app/            pages (home, about, services, projects, contact), layout, sitemap.ts, robots.ts
components/     Navbar, Footer, heroes, cards, gallery + lightbox, form, animation helpers
lib/site.ts     business details and all content
public/images/  client photographs
```

Only client-verified details are used: no address, email, social accounts, certifications or testimonials have been added.
