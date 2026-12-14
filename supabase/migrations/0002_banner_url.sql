-- Wide header image on each case-study page (the card cover is a different crop).
alter table public.case_studies add column if not exists banner_url text;
update public.case_studies set banner_url = 'https://framerusercontent.com/images/g9c2gtOieqPd5XEghHVNsLPTaog.png' where site = 'malikali-de' and slug = 'aip';
update public.case_studies set banner_url = 'https://framerusercontent.com/images/o4KfFjoCvI06UNfzSDt93PsljM.png' where site = 'malikali-de' and slug = 'b2b';
update public.case_studies set banner_url = 'https://framerusercontent.com/images/1CjzmLVcFkv3x4SWN4YOOorkHJM.png' where site = 'malikali-de' and slug = 'sag';
update public.case_studies set banner_url = 'https://framerusercontent.com/images/PrV1Ji1m3GhywS7Z1DZk5g556g.png' where site = 'malikali-de' and slug = 'mtb';
