# AssembleBrand

AssembleBrand’s website is built with Next.js, React, TypeScript, Tailwind CSS, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact inquiries

The contact form prepares an email draft addressed to `assemblebrand1@gmail.com`. The visitor opens the draft in Gmail and presses Send. This manual flow does not require a domain or Gmail App Password. The optional `/api/contact` SMTP handler requires `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `INQUIRY_TO_EMAIL` if automatic sending is enabled later.

## Tawk.to live chat

To enable the site-wide chat widget:

1. In Tawk.to, open the correct property and go to **Administration → Chat Widget**.
2. Copy the Property ID and Widget ID.
3. Add `NEXT_PUBLIC_TAWK_PROPERTY_ID` and `NEXT_PUBLIC_TAWK_WIDGET_ID` to `.env.local` and your deployment environment.
4. Restart the local dev server or redeploy so Next.js can load the public environment values.

The widget is loaded lazily on every page. It stays disabled until both valid IDs are configured.

## Content and launch details

- Homepage copy and sections are in `app/page.tsx` and `components/`.
- Service detail page content and article copy are in `lib/site-content.ts`.
- Service pages live at `/services/[slug]`; articles live at `/insights/[slug]`.
- Confirm that `https://assemblebrand.com` is the canonical production URL before publishing the sitemap and metadata.
- Add reviewed Privacy Policy and Terms pages that disclose the inquiry form and Resend processing before enabling email delivery.
- Add only verified social profile links and approved client testimonials.

## Available commands

```bash
npm run lint
npm run build
```
