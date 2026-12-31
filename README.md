# Mobile Wellness Touch

The website of Mobile Wellness Touch, a mobile massage service in Cape Town, South Africa.

It is a static site built with [Astro](https://astro.build) and TypeScript. There is no payment gateway or tracking. The booking form writes a WhatsApp message on the visitor's own device, and the visitor sends it. The form also saves the request in a MySQL database through a small PHP script.

**Why Astro and not Next.js?** Every page is fixed content and only the menu and forms need a script. Astro sends plain HTML with a few kilobytes of JavaScript, so pages load quickly and can be hosted almost anywhere.

## Run it

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run verify     # type check, lint, unit tests, build, then a check of the built site
npm run preview    # serve the built site from dist/
```

## Change the content

| What | Where |
| --- | --- |
| **Prices** | `src/data/pricing.ts` (the only place prices are written) |
| Phone number, tagline, domain, menu | `src/data/site.ts` |
| Client reviews | `testimonials` in `src/data/site.ts` |
| Service descriptions and images | `src/data/services.ts` |
| Service areas | `src/data/areas.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Featured treatments on the homepage | the two lists at the top of `src/pages/index.astro` |
| Colours and type | the top of `src/styles/global.css` |

After changing a price, update the approved list in `tests/pricing.test.ts` too. The test exists so that a price cannot change by accident. The "From R250" wording in the description in `src/pages/pricing.astro` is typed by hand.

If the domain changes, update `src/data/site.ts`, `astro.config.mjs`, `public/robots.txt` and `scripts/check-site.mjs`. If the phone number changes, update `src/data/site.ts`, the description in `src/pages/contact.astro`, and the tests.

## Structure

```
src/
  assets/images/   source images, resized and converted to WebP at build time
  components/      header, footer, booking form, price rows and other shared parts
  data/            all business content
  layouts/         page shell, metadata and structured data
  lib/             booking validation, WhatsApp message, schema.org data
  pages/           one file per page
  scripts/site.ts  the only browser script: menu, booking form, area enquiry
public/            favicon, logo, share image, robots.txt, security headers
tests/             prices, validation and WhatsApp message
scripts/           check of the built site: links, anchors, headings, metadata
```

## Deploy

`npm run build` writes the whole site to `dist/`. Recommended host: **Cloudflare Pages** (Netlify works the same way). Both build from GitHub, provide HTTPS and read the security headers in `public/_headers`.

1. In Cloudflare, create a Pages project from this repository.
2. Build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION` = `22.23.4`.
3. Test the temporary address Cloudflare gives you, including a real WhatsApp enquiry from a phone.
4. Use `www.mobilewellnesstouch.co.za` as the main address (the preferred domain in Plesk), and redirect `mobilewellnesstouch.co.za` to it.
5. Change the DNS records at your domain registrar only when you are ready to go live. Leave any mail (MX) records alone.
6. After launch, add the site to Google Search Console and submit `https://www.mobilewellnesstouch.co.za/sitemap-index.xml`.

For ordinary cPanel hosting, upload the *contents* of `dist/` to `public_html`. Include the hidden `.htaccess` file, which holds the security headers, caching and the 404 page. Set the HTTPS and `www` redirects in the hosting panel.

### Booking requests database

This part needs PHP 7.4 or newer with `pdo_mysql` and `mbstring`, such as on Plesk. It does not work on Cloudflare Pages or Netlify.

- `public/save-booking.php` saves each request. If saving fails, WhatsApp still opens.
- `/bookings/` is the private page that lists the requests. It is not linked from the site or named in `robots.txt`.
- "Additional information" is never saved, because it can hold health details.
- Requests are deleted 12 months after the preferred date, the next time a request is saved or the private page is opened. Change `KEEP_MONTHS` in `public/bookings/lib.php` and the privacy page together.

Create an empty database, then put `bookings-settings.txt` one level **above** the public folder. The table is made on first use.

```
database name: ...
database user: ...
database password: ...
page password: ... (12 characters or more)
```

Add `database host: ...` only if the database is not on `localhost`. Set `savesBookings` in `src/data/site.ts` to `false` to switch saving off.

### Test copy in a subfolder

`npm run build:subfolder -- /b/` makes a copy in `dist-subfolder/` for an address such as `https://dev.example.com/b/`. Upload its contents to that folder. Search engines are asked not to index it.

## Needs business confirmation

- The Swedish 90-minute price (R800) is higher than the deep tissue 90-minute price (R750). It is published as supplied.
- What the therapist brings (table, linen, oils) and what the client provides. The images show a massage table; the text makes no promise.
- Payment methods, cancellation terms, any travel fee, and the hours in which appointments are offered.
- Which treatments are really the most popular. The homepage features deep tissue, Swedish, aromatherapy and reflexology.
- The example suburbs in `src/data/areas.ts`.
- Real client reviews, with permission. The homepage leaves the section out until then.
- A physical address or Google Business Profile, if one should be published. None is claimed in the structured data.
- The logo, if an approved one already exists. The mark in `src/components/Mark.astro` and `public/` was made for this site.

## Images

All images are original computer-generated 3D scenes made for this website. They contain no stock photography and need no licence. To use real photographs, replace the files in `src/assets/images/` with the same names, and update the descriptions in `src/data/services.ts` and the pages.

Fonts: Marcellus and Figtree, both under the SIL Open Font License, served from this site.
