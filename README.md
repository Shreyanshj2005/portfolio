# Shreyansh Jaiswal: personal portfolio

A single-page portfolio (hero, about, education, skills, experience, projects with detail pages,
certifications, events, resume download and contact form) built with TanStack Start, React 19,
Tailwind CSS v4 and Framer Motion. Contact messages are stored in Supabase.

## Setup

Requires Node.js 22 or newer.

```sh
npm install
cp .env.example .env   # or edit the existing .env; see "Environment" below
npm run dev            # http://localhost:3000 (Vite prints the exact URL)
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build. Also regenerates `src/routeTree.gen.ts`. |
| `npm run lint` | Oxlint. |
| `npm test` | Vitest (routing, content data, contact validation). |
| `npm run format` | Prettier. |

The first `npm run dev` or `npm run build` regenerates `src/routeTree.gen.ts`, which the
`/projects/$slug` route needs. Commit the regenerated file.

## Editing content

All personal content lives in `src/data/portfolio.ts`: profile, CGPA, education, skills,
experience, projects (each becomes `/projects/<slug>`), certifications and event photos.
Photos live in `public/images`. The resume is `public/resume.pdf`.

## Contact form

The form validates in the browser (`src/lib/contact.ts`) and inserts into the
`public.contact_submissions` table. Row-level security only allows inserts with length-checked
fields, so the public key in `.env` cannot read messages back. Read submissions from the
Supabase dashboard (or Lovable Cloud) using your account.

Email notification is **off by default**. The site never claims an email was sent; it only
confirms the message was saved. To turn notifications on, using the template in
`docs/notify-contact.ts.example` (not deployed, not part of the Vite build):

1. Create a [Resend](https://resend.com) account, verify a sending domain, and create an API key.
2. Copy the template to `supabase/functions/notify-contact/index.ts`, then deploy it:
   `supabase functions deploy notify-contact --no-verify-jwt`.
3. Set its secrets: `supabase secrets set WEBHOOK_SECRET=<long random string> RESEND_API_KEY=... CONTACT_TO_EMAIL=you@example.com CONTACT_FROM_EMAIL=portfolio@your-domain.com`.
4. In the Supabase dashboard add a Database Webhook on INSERT of `public.contact_submissions`
   that POSTs to the function URL with header `x-webhook-secret: <the same WEBHOOK_SECRET>`.

If the function is missing a secret it answers 503 and sends nothing. If this project is
managed through Lovable Cloud, Lovable's own email connector is an alternative.

## Environment

`.env` needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (plus the non-`VITE_`
`SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` for server rendering). These are public, browser-safe
keys. Never put a service-role key in this repo.
