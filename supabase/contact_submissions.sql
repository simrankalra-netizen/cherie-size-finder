-- =====================================================================
--  Cherié contact form: the contact_submissions table
-- =====================================================================
--  Where to run this:
--    Supabase dashboard → your project → SQL Editor (left sidebar)
--    → "New query" → paste this whole file → click "Run".
--  Run it once. It is safe to read before running: it only creates one
--  table, switches on Row-Level Security and adds one index.
-- =====================================================================

create table public.contact_submissions (
  id             uuid        primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  name           text        not null check (char_length(name) between 1 and 100),
  email          text        not null check (char_length(email) between 3 and 254),
  phone          text                 check (phone is null or char_length(phone) <= 30),
  message        text        not null check (char_length(message) between 1 and 2000),
  consent_given  boolean     not null check (consent_given = true),
  consent_at     timestamptz not null
);

comment on table public.contact_submissions is
  'Messages from the Cherié website contact form. Written only by the server.';

-- Row-Level Security ON, with NO policies.
-- With RLS on and no policies, the public (browser) keys cannot read,
-- add, change or delete any row. Only the server, using the secret
-- (service role) key, can write here, because that key bypasses RLS.
alter table public.contact_submissions enable row level security;

-- Belt and braces: remove the default table permissions from the two
-- public roles as well, so even a future policy mistake can't expose rows.
revoke all on table public.contact_submissions from anon, authenticated;

-- 3b. Let ONLY the website's server (which uses the secret key, role "service_role")
--     add messages and read recent ones (for the spam limit). Nothing else.
grant select, insert on table public.contact_submissions to service_role;

-- Speeds up the "too many messages from this email" check.
create index contact_submissions_email_created_at_idx
  on public.contact_submissions (email, created_at desc);
