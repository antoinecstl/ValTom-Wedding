-- Table des réponses au formulaire du site (à exécuter dans l’éditeur SQL de Supabase)
create table if not exists public.rsvp (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null default '',
  phone text not null default '',
  attending boolean not null,
  events text[] not null default '{}',
  adults int not null default 0,
  children int not null default 0,
  guest_names text not null default '',
  allergies text not null default '',
  diets text[] not null default '{}',
  diet_details text not null default '',
  message text not null default ''
);

-- Seul le serveur du site (clé service_role) lit et écrit : aucune politique publique.
alter table public.rsvp enable row level security;
