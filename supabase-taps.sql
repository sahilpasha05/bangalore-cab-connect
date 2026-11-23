-- Run once in the Supabase SQL editor. Stores Call / WhatsApp button taps (no personal data).
create table if not exists public.taps (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null,
  page text not null default '',
  label text not null default ''
);
alter table public.taps enable row level security;
drop policy if exists "anyone can log a tap" on public.taps;
create policy "anyone can log a tap" on public.taps for insert to anon with check (true);
grant insert on public.taps to anon;

create or replace function public.admin_list_taps(tok text)
returns setof public.taps
language plpgsql security definer set search_path = public as $$
begin
  perform 1 from public.admin_list_bookings(tok) limit 1;  -- raises "unauthorized" on a bad token
  return query select * from public.taps order by created_at desc limit 500;
end $$;
grant execute on function public.admin_list_taps(text) to anon;
