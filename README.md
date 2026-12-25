# malikali.de

Portfolio site of Malik Ali, rebuilt in code from the Framer project "Malik-Design".
Same stack as malik-ali.com: Next.js 16 (App Router) · Tailwind CSS v4 · shadcn/ui conventions · motion · GSAP (scroll and title animations, see `src/lib/gsap.ts`) · lucide-react · Vercel.

## Pages

| Route | What |
|---|---|
| `/` | Home: hero video, about, core focus marquee, services, portfolio, testimonial, awards |
| `/about` | About, work process, tools, education & experience, services, testimonial ticker |
| `/project` | All case studies, plus Deutli and WerkUI |
| `/aip`, `/b2b`, `/sag`, `/mtb` | Case studies (content in `src/content/projects.ts`) |
| `/redesign` | Product Redesign sales page (not on Google yet) |
| `/ux-audit`, `/design-system` | Service pages, same layout as `/redesign` (not on Google yet) |
| `/contact`, `/imprint`, `/privacy` | Contact and legal pages |

Content lives in `src/content/` (case studies in Supabase table `case_studies`). Images and the hero video are in the public Supabase Storage bucket `site`, built with `framer()` / `ASSETS` in `src/lib/utils.ts` (file names kept from Framer).

## Develop

```bash
npm install
npm run dev
```

## Deploy

A push to `main` goes live through Vercel. Push the merge commit to no other branch until its production build has started: Vercel builds a commit once, so the site can end up with only a preview.
