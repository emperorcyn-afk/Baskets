-- Profiles table (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid references auth.users(id) primary key,
  email text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Baskets table
create table if not exists public.baskets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  icon text not null default 'Wallet',
  color text not null default '#6366f1',
  goal_amount numeric(12, 2) not null default 0,
  current_balance numeric(12, 2) not null default 0,
  description text,
  archived boolean not null default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes
create index if not exists idx_baskets_user_id on public.baskets(user_id);
create index if not exists idx_baskets_archived on public.baskets(archived);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.baskets enable row level security;

-- Profiles policies
create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- Baskets policies
create policy "Users can view their own baskets"
  on public.baskets for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can create their own baskets"
  on public.baskets for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own baskets"
  on public.baskets for update
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can delete their own baskets"
  on public.baskets for delete
  to authenticated
  using (auth.uid() = user_id);

-- Function to update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers for updated_at
drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

drop trigger if exists set_baskets_updated_at on public.baskets;
create trigger set_baskets_updated_at
  before update on public.baskets
  for each row execute procedure public.handle_updated_at();

-- Function to auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
