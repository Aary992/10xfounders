-- 10x founders — applications table
-- Run in Supabase: SQL Editor → New query → paste → Run

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  startup text not null,
  industry text not null,
  social text not null,
  stage text,
  referral text,
  why text not null,
  created_at timestamptz not null default now()
);

comment on table public.applications is '10x founders waitlist applications';
comment on column public.applications.submitted_at is 'Submitted at';
comment on column public.applications.name is 'Full name';
comment on column public.applications.email is 'Email';
comment on column public.applications.phone is 'Phone / WhatsApp';
comment on column public.applications.startup is 'Startup / company';
comment on column public.applications.industry is 'Industry';
comment on column public.applications.social is 'LinkedIn / Instagram';
comment on column public.applications.stage is 'Current stage';
comment on column public.applications.referral is 'Referral name or code';
comment on column public.applications.why is 'Why should you be in the room?';

alter table public.applications enable row level security;

drop policy if exists "Public can submit applications" on public.applications;
create policy "Public can submit applications"
  on public.applications
  for insert
  to anon, authenticated
  with check (true);

-- No SELECT/UPDATE/DELETE policies for anon — visitors can submit only.
-- View applications in Supabase Table Editor (uses your admin session).
