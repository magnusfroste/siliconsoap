DROP POLICY IF EXISTS "Anyone can view hall of shame" ON public.hall_of_shame;

CREATE POLICY "Anyone can view hall of shame"
ON public.hall_of_shame
FOR SELECT
TO public
USING (
  chat_id IS NULL
  OR EXISTS (
    SELECT 1
    FROM public.agent_chats
    WHERE agent_chats.id = hall_of_shame.chat_id
      AND agent_chats.is_public = TRUE
      AND agent_chats.deleted_at IS NULL
  )
);