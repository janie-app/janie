create or replace function start_direct_conversation(target_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  current_id uuid := auth.uid();
  existing_conversation_id uuid;
  new_conversation_id uuid;
  is_mutual boolean;
  initial_status text;
begin
  select c.id into existing_conversation_id
  from conversations c
  join conversation_participants p1 on p1.conversation_id = c.id and p1.profile_id = current_id
  join conversation_participants p2 on p2.conversation_id = c.id and p2.profile_id = target_id
  where c.type = 'direct'
  limit 1;

  if existing_conversation_id is not null then
    return existing_conversation_id;
  end if;

  select exists (
    select 1 from follows where follower_id = current_id and followee_id = target_id
  ) and exists (
    select 1 from follows where follower_id = target_id and followee_id = current_id
  ) into is_mutual;

  initial_status := case when is_mutual then 'accepted' else 'pending' end;

  insert into conversations (type, created_by)
  values ('direct', current_id)
  returning id into new_conversation_id;

  insert into conversation_participants (conversation_id, profile_id, status, invited_by)
  values
    (new_conversation_id, current_id, 'accepted', current_id),
    (new_conversation_id, target_id, initial_status, current_id);

  return new_conversation_id;
end;
$$;

grant execute on function start_direct_conversation(uuid) to authenticated;
