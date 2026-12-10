# NepalGov.org

Responsive React and TypeScript information-gateway prototype for Nepal.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Checks

```bash
npm test
npm run lint
```

To run the Playwright suite against the production preview, start `npm run preview` and set `PLAYWRIGHT_BASE_URL=http://127.0.0.1:4173` when running `npm test`.

## Notes

This frontend identifies NepalGov.org as an independent information gateway. It uses clearly marked sample information and does not represent itself as an official Government of Nepal website.

The current implementation provides the responsive homepage, institutional sections, mobile navigation, language control, text sizing, and a working local search dialog backed by application data.
