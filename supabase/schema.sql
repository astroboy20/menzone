-- Menzone schema. Run once in the Supabase SQL editor.
-- Registration goes through the app's /api/register route using the Auth
-- admin API (service-role key, server-only): accounts are created fully
-- confirmed, so no confirmation emails are ever sent. The access code
-- generated at registration is the password.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid unique references auth.users (id) on delete cascade,
  username text not null unique check (char_length(username) between 3 and 40),
  created_at timestamptz not null default now()
);

create table if not exists public.profile_details (
  profile_id uuid primary key references public.profiles (id) on delete cascade,
  age_range text not null,
  sector text not null,
  career_level text not null check (career_level in ('beginner', 'mid', 'senior')),
  experience text not null,
  mentorship text not null check (mentorship in ('peer', 'strategic', 'both', 'none'))
);

-- ------------------------------------------------------------------- posts
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  topic text not null check (
    topic in (
      'work', 'money', 'relationships', 'family', 'fatherhood', 'growth',
      'wellbeing', 'purpose', 'experiences', 'frustrations', 'other'
    )
  ),
  thread_id uuid,
  thread_index int,
  thread_total int,
  created_at timestamptz not null default now()
);
create index if not exists posts_created_at_idx on public.posts (created_at desc);
create index if not exists posts_thread_idx on public.posts (thread_id, thread_index);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  parent_id uuid references public.comments (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 600),
  created_at timestamptz not null default now()
);
create index if not exists comments_post_idx on public.comments (post_id, created_at);

-- -------------------------------------------------------------- engagement
create table if not exists public.post_likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  primary key (post_id, user_id)
);

create table if not exists public.comment_likes (
  comment_id uuid not null references public.comments (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  primary key (comment_id, user_id)
);

create table if not exists public.saved_posts (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  primary key (post_id, user_id)
);

create table if not exists public.hidden_posts (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  primary key (post_id, user_id)
);

create table if not exists public.reposts (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  quote text check (quote is null or char_length(quote) between 1 and 500),
  created_at timestamptz not null default now()
);
create unique index if not exists reposts_plain_unique
  on public.reposts (post_id, user_id) where quote is null;

create table if not exists public.blocks (
  blocker_id uuid not null references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  target_type text not null check (target_type in ('post', 'comment')),
  target_id uuid not null,
  target_author_id uuid references public.profiles (id) on delete set null,
  reason text not null check (
    reason in ('harassment', 'hate', 'privacy', 'spam', 'other')
  ),
  note text check (note is null or char_length(note) <= 300),
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------- row security
alter table public.profiles enable row level security;
alter table public.profile_details enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.post_likes enable row level security;
alter table public.comment_likes enable row level security;
alter table public.saved_posts enable row level security;
alter table public.hidden_posts enable row level security;
alter table public.reposts enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;

create or replace function public.my_profile_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from public.profiles where auth_id = auth.uid()
$$;

-- profiles: usernames are public; you can only create your own row.
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select using (true);
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles
  for insert with check (auth_id = auth.uid());

-- profile_details: only ever visible to its owner.
drop policy if exists profile_details_select on public.profile_details;
create policy profile_details_select on public.profile_details
  for select using (profile_id = public.my_profile_id());
drop policy if exists profile_details_insert on public.profile_details;
create policy profile_details_insert on public.profile_details
  for insert with check (profile_id = public.my_profile_id());

-- posts & comments: readable by everyone, writable only as yourself.
drop policy if exists posts_select on public.posts;
create policy posts_select on public.posts
  for select using (true);
drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts
  for insert with check (author_id = public.my_profile_id());

drop policy if exists comments_select on public.comments;
create policy comments_select on public.comments
  for select using (true);
drop policy if exists comments_insert on public.comments;
create policy comments_insert on public.comments
  for insert with check (author_id = public.my_profile_id());

-- likes & reposts: counts are public, rows are yours.
drop policy if exists post_likes_select on public.post_likes;
create policy post_likes_select on public.post_likes
  for select using (true);
drop policy if exists post_likes_insert on public.post_likes;
create policy post_likes_insert on public.post_likes
  for insert with check (user_id = public.my_profile_id());
drop policy if exists post_likes_delete on public.post_likes;
create policy post_likes_delete on public.post_likes
  for delete using (user_id = public.my_profile_id());

drop policy if exists comment_likes_select on public.comment_likes;
create policy comment_likes_select on public.comment_likes
  for select using (true);
drop policy if exists comment_likes_insert on public.comment_likes;
create policy comment_likes_insert on public.comment_likes
  for insert with check (user_id = public.my_profile_id());
drop policy if exists comment_likes_delete on public.comment_likes;
create policy comment_likes_delete on public.comment_likes
  for delete using (user_id = public.my_profile_id());

drop policy if exists reposts_select on public.reposts;
create policy reposts_select on public.reposts
  for select using (true);
drop policy if exists reposts_insert on public.reposts;
create policy reposts_insert on public.reposts
  for insert with check (user_id = public.my_profile_id());
drop policy if exists reposts_delete on public.reposts;
create policy reposts_delete on public.reposts
  for delete using (user_id = public.my_profile_id());

-- saved / hidden: private to you.
drop policy if exists saved_posts_all on public.saved_posts;
create policy saved_posts_all on public.saved_posts
  for all using (user_id = public.my_profile_id())
  with check (user_id = public.my_profile_id());

drop policy if exists hidden_posts_all on public.hidden_posts;
create policy hidden_posts_all on public.hidden_posts
  for all using (user_id = public.my_profile_id())
  with check (user_id = public.my_profile_id());

-- blocks & reports: private to you.
drop policy if exists blocks_all on public.blocks;
create policy blocks_all on public.blocks
  for all using (blocker_id = public.my_profile_id())
  with check (blocker_id = public.my_profile_id());

drop policy if exists reports_select on public.reports;
create policy reports_select on public.reports
  for select using (reporter_id = public.my_profile_id());
drop policy if exists reports_insert on public.reports;
create policy reports_insert on public.reports
  for insert with check (reporter_id = public.my_profile_id());
