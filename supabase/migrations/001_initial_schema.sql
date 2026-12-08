-- ============================================================================
-- Hder — Migration SQL initiale (PostgreSQL / Supabase)
-- Principe de minimisation : AUCUN audio n'est jamais stocké.
-- RLS activé sur toutes les tables ; tous les accès passent par le serveur.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Codes d'invitation bêta (limite : 3 conversations / jour / code)
create table if not exists public.invite_codes (
  code text primary key,
  label text,
  active boolean not null default true,
  daily_limit integer not null default 3 check (daily_limit > 0 and daily_limit <= 20),
  created_at timestamptz not null default now()
);

-- 2. Conversations (métadonnées uniquement, zéro audio, zéro transcription brute)
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  invite_code text not null references public.invite_codes(code) on delete restrict,
  level text not null check (level in ('debutant', 'comprend_ne_parle_pas', 'debrouille')),
  scene text not null check (scene in ('grand_mere', 'souk', 'belle_mere')),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  duration_seconds integer not null default 0 check (duration_seconds >= 0 and duration_seconds <= 600),
  turns_count integer not null default 0 check (turns_count >= 0 and turns_count <= 20),
  estimated_cost_usd numeric(10, 6) not null default 0 check (estimated_cost_usd >= 0),
  completed boolean not null default false,
  consent_18_plus boolean not null default true,
  consent_voice boolean not null default true
);

create index if not exists idx_conversations_code_day
  on public.conversations (invite_code, started_at desc);

-- 3. Avis post-conversation & liste d'attente 19 €/an
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null unique references public.conversations(id) on delete cascade,
  invite_code text not null references public.invite_codes(code) on delete restrict,
  rating integer not null check (rating between 1 and 5),
  friction_note text,
  would_pay_19_eur text not null check (would_pay_19_eur in ('oui', 'non', 'peut_etre')),
  optional_email text,
  created_at timestamptz not null default now()
);

-- 4. Plafond journalier global de dépense API
create table if not exists public.daily_spend (
  day date primary key,
  total_cost_usd numeric(10, 6) not null default 0 check (total_cost_usd >= 0),
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS) — activé sur toutes les tables
-- Aucune politique publique : seul le backend (service_role) lit/écrit.
-- ============================================================================

alter table public.invite_codes enable row level security;
alter table public.conversations enable row level security;
alter table public.feedback enable row level security;
alter table public.daily_spend enable row level security;

revoke all on public.invite_codes from anon, authenticated;
revoke all on public.conversations from anon, authenticated;
revoke all on public.feedback from anon, authenticated;
revoke all on public.daily_spend from anon, authenticated;

-- Code bêta d'exemple à personnaliser ou supprimer avant ouverture publique
insert into public.invite_codes (code, label, daily_limit)
values ('HDER-BETA-01', 'Test interne fondateur', 3)
on conflict (code) do nothing;
