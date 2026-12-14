# Client Demo Showcase (React + Vite)

A sleek, dark-themed React agency showcase website for keeping all your client demo links in one place—with category filtering, instant search (`/`), one-click link copying, and an interactive Desktop/Tablet/Mobile preview modal.

## Quick Customization

Open [`src/data/demos.js`](./src/data/demos.js) and edit `SITE_CONFIG`:

1. **Update company details** under `company` (`name`, `shortMark`, `tagline`, `email`, `phone`, `whatsappUrl`, `location`).
2. **Add or edit demo links** in the `demos` array:

```js
{
  id: "my-client-demo",
  title: "Acme Storefront",
  category: "E-Commerce",
  status: "Live Demo", // "Live Demo" | "Staging" | "Concept"
  url: "https://demo.yourdomain.com/acme",
  description: "Short 1-2 line overview of what this demo showcases.",
  tags: ["Storefront", "Mobile First", "Fast Checkout"],
  featured: true,
  previewImage: "", // Optional: e.g. "/assets/acme.png"
  accent: "#38bdf8",
  credentials: null // Optional: { username: "...", password: "...", note: "..." }
}
```

## Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

## Deep-Linking to a Specific Demo

Share a direct link that automatically opens a specific demo preview:

```text
https://your-showcase-domain.com/?demo=velora-commerce
```

## Hosting for Free

- **Vercel / Netlify / Cloudflare Pages**: Connect this repository—build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Build with `npm run build` and deploy the `dist/` folder (already configured with `base: './'` in `vite.config.js`).
