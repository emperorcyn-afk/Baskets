create table if not exists public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  basket_id uuid references public.baskets(id) on delete set null,
  type text not null check (type in ('income', 'expense', 'transfer')),
  amount numeric(12, 2) not null,
  category text not null,
  merchant text,
  description text,
  status text not null default 'completed' check (status in ('completed', 'pending', 'failed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_transactions_user_id on public.transactions(user_id);
create index if not exists idx_transactions_basket_id on public.transactions(basket_id);
create index if not exists idx_transactions_created_at on public.transactions(created_at);
create index if not exists idx_transactions_type on public.transactions(type);

alter table public.transactions enable row level security;

create policy "Users can view their own transactions"
  on public.transactions for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can create their own transactions"
  on public.transactions for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own transactions"
  on public.transactions for update
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can delete their own transactions"
  on public.transactions for delete
  to authenticated
  using (auth.uid() = user_id);

drop trigger if exists set_transactions_updated_at on public.transactions;
create trigger set_transactions_updated_at
  before update on public.transactions
  for each row execute procedure public.handle_updated_at();
