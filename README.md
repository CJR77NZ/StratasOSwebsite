# StrataOS Website

Marketing homepage for the 1 September guided pilot acquisition push.

**Positioning:** Communication Risk Intelligence for strata portfolios.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Inter (Google Fonts)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Guided pilot applications

The form at `/guided-pilot#apply` posts to `POST /api/pilot-application`. In production, configure Resend so submissions are emailed to your inbox.

Copy `.env.example` to `.env.local` and set:

```bash
RESEND_API_KEY=
PILOT_APPLICATION_TO_EMAIL=
PILOT_APPLICATION_FROM_EMAIL=
```

- **Development:** If `PILOT_APPLICATION_TO_EMAIL` is unset, submissions are logged only and the API returns success.
- **Production:** All three variables are required; missing configuration returns a safe 503 without exposing details to the client.
- **Contact fallback:** `pilotContactEmail` in `src/lib/site-config.ts` (default `pilot@strataos.com`).

### Before sharing a production URL

1. Set Resend env vars (`RESEND_API_KEY`, `PILOT_APPLICATION_TO_EMAIL`, `PILOT_APPLICATION_FROM_EMAIL`).
2. Verify the sender domain/address in Resend.
3. Confirm the pilot contact inbox exists (`pilotContactEmail` in `site-config.ts`).
4. Submit one real test application at `/guided-pilot#apply`.
5. Confirm the internal notification and applicant confirmation emails both arrive.

## Page structure

Homepage sections follow the fixed order in [`docs/BRIEF.md`](docs/BRIEF.md):

Hero → Problem → Category → Principal Visibility → Product Proof → Defensible Record → Research → Manager Support → Trust → Pilot → Closing → Footer

Section components live in `src/components/sections/`.

## Next steps

- Refine hero systems visual and portfolio mockup
- Add founder story content
- Optional: subtle signal-trajectory animation, sticky pilot CTA on desktop
