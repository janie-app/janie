-- Sub-categories nested under art_categories
create table sub_art_categories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references art_categories(id) on delete cascade not null,
  name text not null,
  sort_order int,
  unique (category_id, name)
);

-- Latin American sub-categories
insert into sub_art_categories (category_id, name, sort_order)
select ac.id, sub.name, sub.sort_order
from art_categories ac
cross join (
  values
    ('20th Century', 1),
    ('Contemporary', 2)
) as sub(name, sort_order)
where ac.name = 'Latin American';

-- Public read (same as art_categories)
alter table sub_art_categories enable row level security;

create policy "sub art categories are viewable by all"
on sub_art_categories for select
using (true);
