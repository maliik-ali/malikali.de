-- malikali.de content: portfolio case studies
create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  site text not null default 'malikali-de',
  slug text not null,
  card_title text not null,
  cover_url text not null,
  eyebrow text not null default '',
  title_line1 text not null,
  title_line2 text,
  summary text not null default '',
  info jsonb not null default '[]'::jsonb,
  body text not null default '',
  gallery text[] not null default '{}',
  related text[] not null default '{}',
  sort integer not null default 100,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (site, slug)
);
create index if not exists case_studies_site_sort_idx on public.case_studies (site, sort);

create or replace function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists case_studies_updated_at on public.case_studies;
create trigger case_studies_updated_at before update on public.case_studies for each row execute function public.set_updated_at();

alter table public.case_studies enable row level security;
drop policy if exists "read published case studies" on public.case_studies;
create policy "read published case studies" on public.case_studies for select to anon, authenticated using (published);
grant select on public.case_studies to anon, authenticated;
