-- =====================================================================
-- SITE : le site public peut seulement LIRE.
-- Le dashboard écrit avec sa clé secrète : il n'a pas besoin de ces règles.
--
-- Avant : toute personne CONNECTÉE (n'importe quel compte du dashboard,
-- même sans droit « Site internet ») pouvait modifier ou effacer
-- actualités, agenda, documents et paramètres du site, en passant
-- à côté des droits du dashboard.
-- On peut relancer ce fichier sans risque.
-- =====================================================================

alter table public.events    enable row level security;
alter table public.news      enable row level security;
alter table public.documents enable row level security;
alter table public.settings  enable row level security;

drop policy if exists "authenticated_all_events"    on public.events;
drop policy if exists "authenticated_all_news"      on public.news;
drop policy if exists "authenticated_all_documents" on public.documents;
drop policy if exists "authenticated_all_settings"  on public.settings;

-- Lecture publique (le site en a besoin)
drop policy if exists "public_read_events"    on public.events;
drop policy if exists "public_read_news"      on public.news;
drop policy if exists "public_read_documents" on public.documents;
drop policy if exists "public_read_settings"  on public.settings;
create policy "public_read_events"    on public.events    for select to public using (true);
create policy "public_read_news"      on public.news      for select to public using (true);
create policy "public_read_documents" on public.documents for select to public using (true);
create policy "public_read_settings"  on public.settings  for select to public using (true);

-- Vérification : il doit rester UNE règle par table, de type SELECT.
-- Si une autre ligne apparaît (INSERT, UPDATE, DELETE ou ALL), envoie une capture.
select tablename as "table", policyname as "règle", cmd as "action"
from pg_policies
where schemaname = 'public'
  and tablename in ('events', 'news', 'documents', 'settings')
order by tablename, policyname;
