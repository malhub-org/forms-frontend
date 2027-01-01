# MALhub forms

The public application forms: onsite and virtual programmes, the kids programmes, the scholarship
and co-working bookings. A Next.js app that reads programmes and prices from the LMS API and
sends applications and payments to it.

## Run it

```bash
cp .env.example .env.local   # fill it in
pnpm install
pnpm dev                     # http://localhost:3001
```

| Variable | Meaning |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | The LMS API, `http://localhost:8095/v1/` in development |
| `SITE_URL` | This site's public address, used in share images and icons |
| `WEBSITE_NAME` | Shown in the page titles |

`pnpm lint` checks the code; `pnpm build` makes the production build.

## Where things are

| Path | What |
| --- | --- |
| `src/app` | One route per form; `/` redirects to the onsite form |
| `src/components` | The forms and their sections; `ui/` holds the shared controls |
| `src/lib/api.ts`, `src/lib/programmes.ts`, `src/lib/payments.ts`, `src/lib/scholarship.ts` | Calls to the LMS API |
| `src/validators.ts` | The forms' zod schemas |
