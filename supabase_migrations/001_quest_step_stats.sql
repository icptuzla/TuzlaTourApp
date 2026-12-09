-- Quest Step Counter Stats Table (alongside QR Quest tables)
CREATE TABLE IF NOT EXISTS public.quest_step_stats (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  steps_by_phase JSONB NOT NULL DEFAULT '{"1":0,"2":0,"3":0,"4":0}'::jsonb,
  distance_meters_by_phase JSONB NOT NULL DEFAULT '{"1":0,"2":0,"3":0,"4":0}'::jsonb,
  calories_by_phase JSONB NOT NULL DEFAULT '{"1":0,"2":0,"3":0,"4":0}'::jsonb,
  total_steps INTEGER NOT NULL DEFAULT 0 CHECK (total_steps >= 0),
  total_distance_meters DOUBLE PRECISION NOT NULL DEFAULT 0 CHECK (total_distance_meters >= 0),
  total_calories DOUBLE PRECISION NOT NULL DEFAULT 0 CHECK (total_calories >= 0),
  bonus_xp INTEGER NOT NULL DEFAULT 0 CHECK (bonus_xp >= 0),
  weight_kg INTEGER NOT NULL DEFAULT 70 CHECK (weight_kg BETWEEN 20 AND 300),
  height_cm INTEGER CHECK (height_cm IS NULL OR (height_cm BETWEEN 100 AND 250)),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.quest_step_stats ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.quest_step_stats TO authenticated;

CREATE POLICY "Users can read own step stats"
  ON public.quest_step_stats
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own step stats"
  ON public.quest_step_stats
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can update own step stats"
  ON public.quest_step_stats
  FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

