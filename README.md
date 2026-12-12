# StraightEdge Hotel & Suites

This Next.js App Router site describes the hotel and event space in Okeigbo, Ondo State. The reservation page collects a stay inquiry rather than taking payment or confirming room availability.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check the production build, run `npm run build` then `npm start`.

## Content and images

- Edit hotel details, room types, and featured amenities in `src/lib/hotel.ts`.
- Public routes are under `src/app`; the common navigation, image labels, and forms are under `src/components`.
- `public/redesign/` contains generated illustrations, not photographs of the property. Keep the visible labels on all generated images, and replace illustrations with approved property photos when available.
- Confirm room prices and amenities with the hotel before adding claims or rate tables.

## Preview, verify, publish

1. Push a review branch to GitHub and open a pull request against `main`. Check that the Vercel project is connected to this repo at **Settings → Git**.
2. Open the Vercel Preview deployment and check the home page, mobile navigation, all room and amenity images, and stay and event inquiry fields.
3. Keep `RESEND_API_KEY` in Vercel's environment variables, never in source control. The form is unavailable without it; the phone and direct email remain visible. Confirm live email delivery only with the hotel's permission.
4. Merge only after the preview is approved. Confirm which branch is configured for production, then verify the live domain after Vercel deploys.

The contact route sends to the existing hotel inbox using Resend. It does not store submissions and needs no database.
