-- =====================================================================
-- Notifiche push dei nuovi ordini: un record per ogni dispositivo dello staff
-- Eseguire nel SQL Editor DOPO 0004.
-- =====================================================================

create table if not exists public.push_subscriptions (
  endpoint   text primary key,
  user_id    uuid not null references public.staff_members(user_id) on delete cascade,
  p256dh     text not null,
  auth       text not null,
  created_at timestamptz not null default now()
);

-- Nessuna policy: la tabella è accessibile solo al server
alter table public.push_subscriptions enable row level security;
grant all on public.push_subscriptions to service_role;
