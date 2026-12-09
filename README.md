# Velora Chauffeurs (Cabzy) – React rebuild

A local React + Vite copy of the site deployed at
`velora-chauffeurs-wowsms05-5300s-projects.vercel.app` (the site's brand name is **Cabzy**).
It's a one-page site with plain CSS: no Tailwind, no router.

## Run it

```powershell
npm install
```

```powershell
npm run dev
```

Then open http://localhost:5174 (port 5174, because `smart-college-erp`'s client already uses 5173).

Other commands: `npm run build` (production build to `dist/`), `npm run preview` (serve that build).

## Publish on GitHub Pages

One-time setup:

1. Create an **empty** repository named `velora-chauffeurs` on github.com (no README, no .gitignore).
   If you use another name, change `base` in `vite.config.js` to `'/your-repo-name/'`.
2. Connect this folder to it and push the code (replace `YOUR-USERNAME`):

```powershell
git remote add origin https://github.com/YOUR-USERNAME/velora-chauffeurs.git
```

```powershell
git push -u origin main
```

3. Build and publish the site to the `gh-pages` branch:

```powershell
npm run deploy
```

4. On GitHub: **Settings → Pages → Source: Deploy from a branch**, pick `gh-pages` and `/ (root)`, and save.

After a minute or two the site will be live at `https://YOUR-USERNAME.github.io/velora-chauffeurs/`.

Every update afterwards: `git add .`, `git commit -m "what changed"`, `git push`, then `npm run deploy`.

## Where things are

| Path | What |
|---|---|
| `src/data/content.js` | All text, phone/WhatsApp number, fleet, routes, FAQs, image settings |
| `src/components/` | One component per section: Header, Hero, BookingForm, About, Services, Fleet, WhyUs, Routes, Steps, Testimonials, Faq, Contact, Footer, FloatingButtons |
| `src/index.css` | Colours (CSS variables), buttons, shared section styles |
| `src/components/*.css` | Styles and mobile breakpoints (850px, 650px, 380px) per area |

## What is not an exact copy

- **Photos**: just like the live site, the car photos load straight from other websites (yimg.jp,
  gaadicdn.com, cardekho.com, autocarindia.com, trucksbuses.com), so they need internet and would disappear if
  those sites remove them. To keep your own copies, put the files in `public/images/` and change the URLs at the
  top of `src/data/content.js` to `/images/your-file.jpg`.
- **Booking form**: there is no backend, the same as the live site. Submitting builds a WhatsApp message and opens
  `wa.me/917715095487`.
- **Map**: a Google Maps embed (iframe) of Mumbai, the same as the live site. It needs internet.
