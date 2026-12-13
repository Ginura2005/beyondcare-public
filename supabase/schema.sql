-- BeyondCare MVP schema. Run in the Supabase SQL editor after legal/safeguarding review.
-- Children are intentionally kept in a restricted table. Nothing in this schema creates a public child profile.

create type public.app_role as enum ('patron', 'home_manager', 'admin');
create type public.verification_tier as enum ('browsing', 'deeper_engagement');
create type public.content_status as enum ('pending', 'approved', 'rejected');
create type public.giving_status as enum ('pending', 'active', 'completed', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'patron',
  verification_tier public.verification_tier not null default 'browsing',
  display_name text,
  created_at timestamptz not null default now()
);

create table public.homes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  district text not null,
  story text not null,
  care_approach text not null,
  verified_at timestamptz,
  aggregate_child_count integer not null default 0 check (aggregate_child_count >= 0),
  reunified_this_year integer not null default 0 check (reunified_this_year >= 0),
  needs text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table public.home_private (
  home_id uuid primary key references public.homes(id) on delete cascade,
  registration_certificate_path text not null,
  safeguarding_contact jsonb not null default '{}'::jsonb,
  payment_configuration jsonb not null default '{}'::jsonb,
  enrolment_history jsonb not null default '[]'::jsonb
);

-- This table must never be exposed through the public API to unauthenticated users.
create table public.child_support_references (
  id uuid primary key default gen_random_uuid(),
  home_id uuid not null references public.homes(id) on delete cascade,
  support_reference text not null unique,
  status text not null default 'active' check (status in ('active', 'paused', 'closed')),
  created_at timestamptz not null default now()
);

create table public.givings (
  id uuid primary key default gen_random_uuid(),
  patron_id uuid not null references public.profiles(id) on delete restrict,
  home_id uuid not null references public.homes(id) on delete restrict,
  child_support_reference_id uuid references public.child_support_references(id) on delete restrict,
  amount_lkr integer not null check (amount_lkr > 0),
  frequency text not null check (frequency in ('once', 'monthly', 'quarterly')),
  status public.giving_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.updates (
  id uuid primary key default gen_random_uuid(),
  home_id uuid not null references public.homes(id) on delete cascade,
  body text not null,
  moderation_status public.content_status not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.homes enable row level security;
alter table public.home_private enable row level security;
alter table public.child_support_references enable row level security;
alter table public.givings enable row level security;
alter table public.updates enable row level security;

create policy "public can view verified homes" on public.homes for select using (verified_at is not null);
create policy "users can view their own profile" on public.profiles for select using (auth.uid() = id);
create policy "users can update their own profile" on public.profiles for update using (auth.uid() = id);
create policy "patrons can view their own giving" on public.givings for select using (auth.uid() = patron_id);
create policy "patrons can request giving" on public.givings for insert with check (auth.uid() = patron_id);

-- Protected references are available only to deeper-engagement supporters, never to visitors.
create policy "verified supporters can view protected references" on public.child_support_references for select using (
  exists (
    select 1 from public.profiles
    where profiles.id = auth.uid() and profiles.verification_tier = 'deeper_engagement'
  )
);

create policy "supporters can view approved updates for supported homes" on public.updates for select using (
  moderation_status = 'approved' and exists (
    select 1 from public.givings
    where givings.home_id = updates.home_id
      and givings.patron_id = auth.uid()
      and givings.status in ('active', 'completed')
  )
);

-- Admin and manager write policies are deliberately omitted. Add them only with server-side role checks.
