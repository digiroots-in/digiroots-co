# Digiroots SEO Setup — Ayush's checklist

Code side is done in this branch. These steps need your accounts:

## 1. Google Analytics 4 + Tag Manager
- GTM container **GTM-NJBGM4MC** is installed site-wide (head + noscript).
- GA4 **G-3ZFSMQKCGC** fires via gtag.js alongside GTM.
- ⚠️ Do **NOT** add a GA4 pageview tag inside GTM — pageviews would double-count.
  If you later move GA4 fully into GTM, set `NEXT_PUBLIC_GA_ID=off` in Vercel env.
- Verify after deploy: GA4 → Reports → Realtime, and GTM Preview mode.

## 2. Google Search Console
1. search.google.com/search-console → Add property → Domain: `digiroots.co`
2. Verify via DNS TXT record at your registrar (preferred), or paste the
   HTML-tag token into Vercel env `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploy.
3. Sitemaps → submit `https://digiroots.co/sitemap.xml`
4. URL Inspection → request indexing for home + 4 landing pages.

## 3. Google Business Profile (biggest local ranking lever)
Profile exists: https://share.google/DhVs9N3ayMMfvgvhK
1. Verify you own/manage it (google.com/business); complete every field:
   primary category Marketing agency (secondary: Website designer,
   Advertising agency), services, hours (Mon–Sat 10:00–18:00), photos
   (office/team/work), website link with UTM, service areas Kolhapur + Pune.
2. NAP must match the website exactly: Digiroots, phone +91 70284 69067,
   https://digiroots.co — same on Instagram @digiroots.co and citations.
3. Ask your 11+ partners for Google reviews (share the profile/review link;
   reply to every review). Never buy or invent reviews.
4. Post weekly updates (offers, work, reels) and keep hours updated.

## 4. Vercel
- Connect Vercel to Muse / confirm this repo deploys digiroots.co.
- Env vars: see `.env.example`. www → non-www redirect is in `vercel.json`.

## 5. Confirm these facts (needed for schema/GBP NAP)
- Confirmed 24 Dec 2026: phone/WhatsApp +91 70284 69067, Instagram
  @digiroots.co, GBP https://share.google/DhVs9N3ayMMfvgvhK
- Still needed: exact address (or service-area only?), pricing starting
  points, partner count.

## Ranking reality
Technical/on-page/local foundations are in. Local #1 typically needs
3–6 months of GBP reviews, citations, case studies/blog content and links
after deploy. Kolhapur keywords should move before Pune (directory-dominated).
