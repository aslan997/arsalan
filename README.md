# Muhammad Arsalan Ishaq — Portfolio

A Mirror's Edge-inspired portfolio built with Next.js 15, Framer Motion, and a bold red-and-white futuristic aesthetic.

## Stack
- **Next.js 15** (App Router)
- **Framer Motion** — scroll parallax, entrance animations, stagger effects
- **Canvas API** — animated particle network in hero
- **Google Fonts** — Barlow Condensed + DM Sans + DM Mono
- **Tailwind CSS** — utility styles
- **TypeScript** — full type safety

## Design System
- **Colors**: `#E8210A` (Mirror's Edge red) · `#F5F0EB` (off-white) · `#0E0C0B` (near-black)
- **Clip-paths**: Angular polygon cuts on cards and buttons (Mirror's Edge aesthetic)
- **Custom cursor**: Dot + lagging ring with red blend-mode effect
- **Fonts**: Barlow Condensed (headings, uppercase) + DM Sans (body) + DM Mono (labels, code)

## Sections
1. **Hero** — Full-screen with canvas particle system, parallax text, animated stats
2. **About** — Two-column with trait cards and angular clip-paths
3. **Skills** — Animated progress bars with 4-column tech grid + tag cloud
4. **Experience** — Tabbed timeline (Softlinks → Imobilize → Cudy)
5. **Projects** — Hover-animated cards with featured badges
6. **Contact** — Split layout with clickable links + copy-to-clipboard email

## SEO
- Full Open Graph + Twitter Card meta
- JSON-LD Person schema
- Canonical URL
- Semantic HTML landmarks

## Getting Started
```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm start         # serve production
```

## Deployment
Works out of the box on **Vercel** — just connect your repo and deploy.
Update `metadataBase` in `app/layout.tsx` with your real domain.

## Customization
- **Projects**: Edit `components/Projects.tsx` → `projects` array
- **Social links**: Edit `components/Contact.tsx` → `links` array  
- **Colors**: Edit `app/globals.css` → `:root` CSS variables
- **Domain**: Update `https://arsalanishaq.dev` in `app/layout.tsx`
