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

Content lives in `src/content/` (case studies in Supabase table `case_studies`). Original images are in the public Supabase Storage bucket `site`, named with `framer()` in `src/lib/utils.ts` (file names kept from Framer).

### Images and speed

- Show photos and screenshots with `<SiteImage>`. It serves small WebP copies from `public/images/site`. For a new image in Supabase Storage, run `node scripts/optimize-images.mjs <file name>` and commit the result; until then the original loads.
- `/images/site` is cached by browsers for a year and `/images`, `/videos` for 30 days, so give a changed file a new name.
- The home hero shows a still image first and loads the video after the page (`src/components/home/hero-video.tsx`).
- CSS is inlined into every page. Classes only the service pages use live in `service-pages.css`; import it in each new service page.

## Develop

```bash
npm install
npm run dev
```

## Deploy

A push to `main` goes live through Vercel. Push the merge commit to no other branch until its production build has started: Vercel builds a commit once, so the site can end up with only a preview.
