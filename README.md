# Nepal Smart Guide — Full-stack AdSense-ready starter

## Stack
Next.js + TypeScript + Prisma + PostgreSQL. The app includes article publishing, categories, contact messages, admin login, SEO metadata, sitemap, robots.txt, privacy/terms/disclaimer pages, and an AdSense placeholder.

## Local setup
1. Install Node.js 20+.
2. Copy `.env.example` to `.env` and fill `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `NEXT_PUBLIC_SITE_URL`.
3. Run `npm install`.
4. Run `npx prisma db push`.
5. Run `npm run db:seed`.
6. Run `npm run dev` and open http://localhost:3000.
7. Admin: http://localhost:3000/admin.

## Deployment
Use any Node-compatible host plus managed PostgreSQL. Set all environment variables in the host dashboard. Run `npm run build` and `npm start`.

## AdSense
Do not submit the sample articles as if they were your own. Replace them with substantial, original content based on your actual knowledge/research and add accurate legal/privacy details. After you have an eligible AdSense account and site, add the exact Google-provided verification/ad code and replace `public/ads.txt` with the exact entry Google gives you.

Google reviews the whole site and approval is not guaranteed. Do not buy traffic, encourage ad clicks, or build pages primarily for ads.
