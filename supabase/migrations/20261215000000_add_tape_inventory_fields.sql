-- Gunavathi Devi Textiles: tape inventory and specification fields.
-- Run once in Supabase SQL Editor for the database connected to this website.
alter table public.products
  add column if not exists stock_quantity integer,
  add column if not exists width text not null default '',
  add column if not exists length text not null default '',
  add column if not exists color text not null default '',
  add column if not exists minimum_order text not null default '',
  add column if not exists availability_status text not null default 'ask';

alter table public.products
  drop constraint if exists products_stock_quantity_nonnegative,
  drop constraint if exists products_availability_status_check;

alter table public.products
  add constraint products_stock_quantity_nonnegative
    check (stock_quantity is null or stock_quantity >= 0),
  add constraint products_availability_status_check
    check (availability_status in ('in_stock','out_of_stock','made_to_order','ask'));

-- Convert the old shared category into the three allowed tape categories.
-- Non-tape legacy entries are hidden, not deleted.
update public.products
set category = case
  when lower(name) like '%plain%' then 'Plain Tape'
  when lower(name) like '%rope%' then 'Name Rope'
  when lower(name) like '%tape%' then 'Name Tape'
  else category
end,
published = case
  when lower(name) like '%plain%' or lower(name) like '%rope%' or lower(name) like '%tape%' then published
  else false
end
where category not in ('Name Rope','Name Tape','Plain Tape')
   or (lower(name) not like '%plain%' and lower(name) not like '%rope%' and lower(name) not like '%tape%');
