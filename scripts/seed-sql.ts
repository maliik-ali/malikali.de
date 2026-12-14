// Generates supabase/seed.sql from src/content/projects.ts.  Run: npx tsx scripts/seed-sql.ts > supabase/seed.sql
import { projects } from "../src/content/projects";

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
const arr = (a: string[]) => `array[${a.map(q).join(", ")}]::text[]`;

const rows = projects.map(
  (p, i) =>
    `(${[q(p.slug), q(p.card), q(p.cover), q(p.banner), q(p.eyebrow), q(p.title[0]), p.title[1] ? q(p.title[1]) : "null", q(p.summary), `${q(JSON.stringify(p.info))}::jsonb`, q(p.body), arr(p.gallery), arr(p.related), String((i + 1) * 10)].join(", ")})`
);

console.log(`insert into public.case_studies (slug, card_title, cover_url, banner_url, eyebrow, title_line1, title_line2, summary, info, body, gallery, related, sort) values
${rows.join(",\n")}
on conflict (site, slug) do update set card_title = excluded.card_title, cover_url = excluded.cover_url, banner_url = excluded.banner_url, eyebrow = excluded.eyebrow,
  title_line1 = excluded.title_line1, title_line2 = excluded.title_line2, summary = excluded.summary, info = excluded.info,
  body = excluded.body, gallery = excluded.gallery, related = excluded.related, sort = excluded.sort;`);
