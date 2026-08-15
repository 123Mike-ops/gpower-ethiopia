# G-Power Ethiopia — Website

A Vite + React single-page site for G-Power Ethiopia (LiFePO₄ battery storage,
hybrid solar inverters, solar panels, solar street lights).

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

## Deploy to Vercel

**Option A — Vercel CLI**

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite (build command `vite build`,
output directory `dist`) so you can accept the defaults.

**Option B — GitHub + Vercel dashboard**

1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com/new and import that repository.
3. Vercel will detect the Vite framework preset automatically. Leave the
   build command as `vite build` and output directory as `dist`, then
   click **Deploy**.

## Editing content

- All page copy and structure: `src/App.jsx`
- All styling (colors, type, layout): `src/index.css`
- Product/installation photos: `src/assets/` — swap files here and update
  the `import` lines at the top of `src/App.jsx` to use new filenames.
- Phone number / WhatsApp link: the `PHONE`, `PHONE_TEL`, and `WHATSAPP`
  constants near the top of `src/App.jsx`.

## Notes

- Fonts (Space Grotesk, Inter, IBM Plex Mono) load from Google Fonts via
  `@import` in `src/index.css`. For best performance in production, consider
  switching to `<link>` preconnect tags in `index.html` instead.
- Images are compressed JPGs already sized for web (~20–75 KB each).
