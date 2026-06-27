# Watch Paranormal Shows

SEO-first guide for **where to watch paranormal shows** — funnels viewers to [SparkTV](https://sparktv.ai).

**Live:** https://watchparanormalshows.com

## Stack

- [Astro](https://astro.build) (static, zero client JS)
- Tailwind CSS v4
- CSS variables in `src/styles/global.css` for easy re-skinning
- Content/data in `src/data/`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # generates og-image.png + static site
npm run preview    # preview production build
npm run verify:links  # check all outbound URLs
```

## Deploy

Deployed to Vercel. DNS via Porkbun:

- `A` `@` → `76.76.21.21`
- `CNAME` `www` → `cname.vercel-dns.com`
