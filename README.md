# KITA SABAH
A server-rendered community NGO website for www.kitasabah.com. Cloudflare Workers serves the pages and static assets. A SQLite-backed Durable Object stores editorial drafts, published programmes and staff enquiries.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Wrangler prints the local address. Local records belong to the development environment. The programme directory starts with 30 proposed sessions across all 12 months of 2027, six per pillar. The calendars on the homepage, programme directory and detail pages read the same published records. Each of the 30 proposed programmes has its own illustrative image, workshop activities and takeaways. Visit `/programmes/?preview=1` to inspect the labelled sample directory, and `/programmes/digital-skills-workshop/` for the sample detail layout. Both previews request no indexing.

## Deploy on Cloudflare Workers

Import this GitHub repository into Workers Builds or run `npm ci` and `npm run deploy` in a Cloudflare-authenticated checkout. For Git integration use the repository root, Node 22+, and deploy command `npm run deploy`. Wrangler uploads the public assets and creates the SQLite Durable Object using the migration in wrangler.jsonc. For a local packaging check use `npm run check:deploy`.

After deployment, attach **www.kitasabah.com** as a Worker custom domain in the Cloudflare zone. Canonical URLs, robots.txt, sitemap.xml and structured data already use the www domain. Set an apex-to-www redirect if you also control kitasabah.com.

## Editorial workflow

English uses the existing public URLs. Bahasa Melayu uses the same paths under `/ms/`. The header language switch preserves the current page and its filters. The 2027 curriculum includes Malay copy. Staff can add Malay overrides for new programme descriptions and pillar introductions in the editor.

Shared links include a branded 1200 × 630 JPEG in their Open Graph and Twitter card metadata. The image URL uses the request host so previews work on both the Workers hostname and the custom domain.

Set strong, different Worker secrets named `EDITOR_PASSWORD` and `PUBLISHER_PASSWORD` with Wrangler secret put or the Cloudflare dashboard. Keep local secrets in the ignored .dev.vars file. Visit `/manage/` over HTTPS and sign in as **editor** or **publisher** with the corresponding secret. Editors save drafts and preview them. Publishers also publish, withdraw and read the staff enquiry inbox. Existing pages stay live while a revised draft is being prepared. Concurrent edits prompt the second editor to reopen the record.

The 2027 plan imports once per database. Publishers can reschedule or withdraw individual entries without the import restoring them. Set the calendar date to make a programme appear in that month of the 2027 calendar. Proposed sessions accept enquiries only. Create a programme, choose its audience and pillar, enter eligibility and participation details, add one activity or takeaway per line, and publish. Programme URLs use the stable slug. The directory, related pillar list and XML sitemap update from published records. Open registration closes automatically at its Sabah-local deadline. Editors can also update pillar introductions.

## Opening enquiries

The form stays closed until the NGO sets a publisher secret, a verified **PUBLIC_CONTACT_EMAIL**, an approved integer **ENQUIRY_RETENTION_DAYS** (1–3650), and **PRIVACY_APPROVED=true**. Set the latter three as Worker environment variables. The email is the public fallback channel shown on Contact. Successful submissions are delivered to the publisher's private **Staff office → Enquiry inbox** at `/manage/?inbox=1`. This version uses the staff inbox for delivery. Email forwarding is a separate integration.

The server verifies form data, rate limits submissions, and stores each request ID once. A Durable Object alarm removes expired enquiries. Approve the live Privacy Notice and test a submission with the inbox owner before inviting enquiries. Cloudflare platform backups and account-level logging have separate retention settings for the operator to review.

## Artwork and design

The approved Kinabalu Horizon ImageGen artwork supplies community illustrations, portraits, icons and decorative layers. The home landscape was reconstructed where lettering and controls obscured the background. The imagery illustrates KITA SABAH's aims. Plus Jakarta Sans is self-hosted with its SIL licence in public/fonts. Motion respects the device's reduced-motion preference.

See [search research](SEARCH.md) for landing-page intent and relevant Sabah organisations.

