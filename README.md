# VLA Homes

Consumer-facing residential homebuilder and home-sales site for VLA Homes, the finished-home brand of Vest Loans ATL in Metro Atlanta.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

The interest list posts to `/api/inquiries`. Locally, inquiries persist in `.pglite/`. Published deploys use the Postgres database declared in `cursor-app.json`.

## Updating inventory

Edit `src/data/homes.ts` for prices, statuses, specs, and photo paths. Real listing photos live in `public/homes/` and architectural sheets live in `public/renderings/almont/`.
