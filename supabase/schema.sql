-- Jalankan script ini di Supabase SQL Editor (Project -> SQL Editor -> New Query)
-- Script ini membuat tabel untuk Agenda, Habit, Keuangan, Jurnal, dan Goals dengan RLS aktif.

create extension if not exists "pgcrypto";

-- 1. Agenda & To-do
create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  category text not null default 'Pribadi',
  due_date text not null,
  priority text not null default 'medium',
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.todos enable row level security;
create policy "Users can manage own todos" on public.todos
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2. Habit Tracker
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  emoji text not null default '✨',
  completed_dates text[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.habits enable row level security;
create policy "Users can manage own habits" on public.habits
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3. Catatan Keuangan
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  amount numeric not null,
  type text not null check (type in ('income', 'expense')),
  category text not null default 'Lainnya',
  date text not null,
  note text default '',
  created_at timestamptz not null default now()
);

alter table public.transactions enable row level security;
create policy "Users can manage own transactions" on public.transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 4. Jurnal & Mood Tracker
create table if not exists public.journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  date text not null,
  mood text not null default 'tenang',
  gratitude text default '',
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.journals enable row level security;
create policy "Users can manage own journals" on public.journals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 5. Target & Goals
create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  category text not null default 'Pengembangan Diri',
  target_date text default '',
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.goals enable row level security;
create policy "Users can manage own goals" on public.goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
