-- Enable RLS
alter table profiles enable row level security;
alter table artworks enable row level security;
alter table conversation_participants enable row level security;
alter table messages enable row level security;

-- Profiles: public ones visible to all, private only to owner
create policy "public profiles are viewable by all"
on profiles for select
using (is_public = true or id = auth.uid());

create policy "users manage own profile"
on profiles for update
using (id = auth.uid());

create policy "users insert own profile"
on profiles for insert
with check (id = auth.uid());

-- Artworks: same public/private logic
create policy "public artworks are viewable by all"
on artworks for select
using (is_public = true or owner_id = auth.uid());

create policy "owners manage their artworks"
on artworks for all
using (owner_id = auth.uid());

-- Interests and profile_interests: readable by all, writable by owner
alter table interests enable row level security;
alter table profile_interests enable row level security;

create policy "interests are viewable by all"
on interests for select
using (true);

create policy "users manage own profile interests"
on profile_interests for all
using (profile_id = auth.uid());

-- Conversation participants: only visible to the participant themself
create policy "participants can view their conversations"
on conversation_participants for select
using (profile_id = auth.uid());

create policy "participants can update their status"
on conversation_participants for update
using (profile_id = auth.uid());

-- Messages: only readable/sendable by accepted participants
create policy "accepted participants can read messages"
on messages for select
using (
  exists (
    select 1 from conversation_participants cp
    where cp.conversation_id = messages.conversation_id
    and cp.profile_id = auth.uid()
    and cp.status = 'accepted'
  )
);

create policy "accepted participants can send messages"
on messages for insert
with check (
  sender_id = auth.uid()
  and exists (
    select 1 from conversation_participants cp
    where cp.conversation_id = messages.conversation_id
    and cp.profile_id = auth.uid()
    and cp.status = 'accepted'
  )
);

-- Art categories: public read
alter table art_categories enable row level security;

create policy "art categories are viewable by all"
on art_categories for select
using (true);

-- Follows: users manage their own follows
alter table follows enable row level security;

create policy "follows are viewable by all"
on follows for select
using (true);

create policy "users manage own follows"
on follows for all
using (follower_id = auth.uid());
