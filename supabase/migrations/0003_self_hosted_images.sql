-- Images moved from Framer's CDN to the public Storage bucket "site" (same file names).
insert into storage.buckets (id, name, public) values ('site', 'site', true) on conflict (id) do update set public = true;

update public.case_studies set
  cover_url  = replace(cover_url,  'https://framerusercontent.com/', 'https://ciqudcfzwxfviystcwqj.supabase.co/storage/v1/object/public/site/'),
  banner_url = replace(banner_url, 'https://framerusercontent.com/', 'https://ciqudcfzwxfviystcwqj.supabase.co/storage/v1/object/public/site/'),
  body       = replace(body,       'https://framerusercontent.com/', 'https://ciqudcfzwxfviystcwqj.supabase.co/storage/v1/object/public/site/'),
  gallery    = (select array_agg(replace(g, 'https://framerusercontent.com/', 'https://ciqudcfzwxfviystcwqj.supabase.co/storage/v1/object/public/site/') order by i)
                from unnest(gallery) with ordinality as t(g, i))
where site = 'malikali-de';
