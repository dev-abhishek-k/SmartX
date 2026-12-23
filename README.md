# Samratx Business Club

A responsive Next.js website for discovering Samratx Business Club and sending membership or contact enquiries.

## Requirements

- Node.js 20.9 or later
- npm

## Local development

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The `.env.local` file can stay empty while developing; form submissions then show a clear setup message and provide the published contact email. Before accepting real enquiries, set `FORM_ENDPOINT` to an HTTPS JSON endpoint operated by an approved email or form provider. The server sends `type`, `name`, `email`, `phone`, `organization`, and `message` as a JSON POST. Keep provider credentials in the provider integration's server-side secret store; do not place them in client code. Verify the receiving provider, its privacy and retention terms, and delivery before launch.

## Checks

```bash
npm run lint
npm test
npm run build
```

## Deployment

Deploy to a Node.js hosting provider that supports Next.js. Configure the production `FORM_ENDPOINT` as a secure environment variable at the hosting provider, then submit test contact and membership enquiries and confirm receipt at the approved team inbox. Set the public canonical site URL in `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts` if the production domain differs from `https://samratx.com`.

The Node built-in tests (`node --test`) inspect enquiry validation and delivery safeguards without starting a server.

## Launch details to confirm

- Approved Samratx email address and HTTPS form-delivery provider
- Official website domain, physical location, and social account URLs
- Membership eligibility, process, structure, and fees
- Approved event programme, dates, venues, and booking details
- Approved brand assets and final privacy/terms review

These details are currently presented as clear placeholders rather than invented club facts, events, pricing, partner claims, statistics, or testimonials. Images are loaded from Unsplash at display time. There are no tracking scripts or analytics calls; CTA links are ready for a consent-aware analytics integration once a provider and tracking policy are approved.
