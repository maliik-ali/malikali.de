import { revalidateTag } from "next/cache";

/**
 * On-demand refresh after editing content in Supabase.
 * POST /api/revalidate?secret=REVALIDATE_SECRET  (wire it to a Supabase Database Webhook on case_studies)
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  if (!process.env.REVALIDATE_SECRET || url.searchParams.get("secret") !== process.env.REVALIDATE_SECRET) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag("case_studies", "max");
  return Response.json({ ok: true, revalidated: ["case_studies"] });
}
