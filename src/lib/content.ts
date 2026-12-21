import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { projects as seedProjects, type Project } from "@/content/projects";
import { toGerman } from "@/content/projects-de";
import type { Lang } from "@/lib/i18n";

/**
 * Content access, same pattern as malik-ali.com. Uses Supabase when configured
 * (NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY / _PUBLISHABLE_KEY),
 * otherwise the local seed in src/content. Cached with 'use cache' and tagged so
 * /api/revalidate can refresh it after an edit in Supabase.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
/** Several sites share one Supabase project; every row has a `site` column. */
export const SITE = process.env.NEXT_PUBLIC_SITE_KEY ?? "malikali-de";
export const hasSupabase = Boolean(url && key);

type Row = {
  slug: string;
  card_title: string;
  cover_url: string;
  banner_url: string | null;
  eyebrow: string;
  title_line1: string;
  title_line2: string | null;
  summary: string;
  info: { label: string; value: string }[];
  body: string;
  gallery: string[];
  related: string[];
};

const toProject = (r: Row): Project => ({
  slug: r.slug,
  card: r.card_title,
  cover: r.cover_url,
  banner: r.banner_url ?? r.cover_url,
  eyebrow: r.eyebrow,
  title: [r.title_line1, r.title_line2 ?? ""],
  summary: r.summary,
  info: r.info ?? [],
  body: r.body,
  gallery: r.gallery ?? [],
  related: r.related ?? [],
});

/** Case studies in the given language (German text from src/content/projects-de.ts). */
export async function getProjects(lang: Lang = "en"): Promise<Project[]> {
  const list = await getProjectsEn();
  return lang === "de" ? list.map(toGerman) : list;
}

async function getProjectsEn(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("case_studies");
  if (!hasSupabase) return seedProjects;
  const db = createClient(url!, key!, { auth: { persistSession: false } });
  const { data, error } = await db.from("case_studies").select("*").eq("site", SITE).eq("published", true).order("sort");
  if (error) {
    console.error("Supabase case_studies:", error.message);
    return seedProjects;
  }
  return data?.length ? (data as Row[]).map(toProject) : seedProjects;
}

export async function getProject(slug: string, lang: Lang = "en"): Promise<Project | null> {
  return (await getProjects(lang)).find((p) => p.slug === slug) ?? null;
}
