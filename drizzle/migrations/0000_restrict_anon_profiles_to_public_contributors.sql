DROP POLICY IF EXISTS "Anon can view public profile columns" ON public.profiles;

CREATE POLICY "Anon can view public profile columns"
ON public.profiles
FOR SELECT
TO anon
USING (
  user_id IN (
    SELECT gs.proposed_by
    FROM public.global_songs AS gs
    WHERE gs.status = 'approved'::public.song_status
      AND gs.hidden = false
  )
);

CREATE INDEX IF NOT EXISTS global_songs_public_proposer_idx
ON public.global_songs (proposed_by)
WHERE status = 'approved'::public.song_status AND hidden = false;