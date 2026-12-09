-- Align Supabase achievement / badge names with current Tuzla Quest phases
-- Run in Supabase SQL Editor if your achievements table still has legacy names.

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'achievements'
  ) THEN
    UPDATE public.achievements SET title = 'Old Town', name = 'Old Town'
      WHERE key IN ('phase_1', 'old_town', 'carsija') OR id::text IN ('phase_1', 'old_town', 'carsija');

    UPDATE public.achievements SET title = 'Bosnian Kingdom', name = 'Bosnian Kingdom'
      WHERE key IN ('phase_2', 'bosnian_kingdom', 'medieval_kingdom') OR id::text IN ('phase_2', 'bosnian_kingdom', 'medieval_kingdom');

    UPDATE public.achievements SET title = 'Pannonian Sailor', name = 'Pannonian Sailor'
      WHERE key IN ('phase_3', 'pannonian_sailor') OR id::text IN ('phase_3', 'pannonian_sailor');

    UPDATE public.achievements SET title = 'Winner of Salt City', name = 'Winner of Salt City'
      WHERE key IN ('phase_4', 'grand_finale', 'bingo_final', 'salt_city_winner') OR id::text IN ('phase_4', 'grand_finale', 'bingo_final', 'salt_city_winner');
  END IF;
END $$;

