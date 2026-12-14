# malikali.de

Portfolio site of Malik Ali, rebuilt in code from the Framer project "Malik-Design".
Same stack as malik-ali.com: Next.js 16 (App Router) · Tailwind CSS v4 · shadcn/ui conventions · motion · lucide-react · Vercel.

## Pages

| Route | What |
|---|---|
| `/` | Home: hero video, about, core focus marquee, services, portfolio, testimonial, awards |
| `/about` | About, work process, tools, education & experience, services, testimonial ticker |
| `/project` | All case studies |
| `/aip`, `/b2b`, `/sag`, `/mtb` | Case studies (content in `src/content/projects.ts`) |
| `/products` | Deutli and WerkUI |
| `/contact`, `/imprint`, `/privacy` | Contact and legal pages |

Content lives in `src/content/`. Images are served from the Framer CDN (`framerusercontent.com`) via `framer()` in `src/lib/utils.ts`.

## Develop

```bash
npm install
npm run dev
```
