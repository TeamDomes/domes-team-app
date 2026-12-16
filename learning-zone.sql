-- Learning Zone: training progress, quiz history, passport stamps, policy acknowledgments.
-- Run once in the Supabase SQL Editor. Module content lives in code (lib/learning).

-- Best result per person per module
CREATE TABLE IF NOT EXISTS learning_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id TEXT REFERENCES team(id) NOT NULL,
  module_id TEXT NOT NULL,
  best_score INTEGER NOT NULL DEFAULT 0,      -- percent
  attempts INTEGER NOT NULL DEFAULT 0,
  passed_at TIMESTAMPTZ,                      -- most recent passing attempt (drives refreshers)
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (team_member_id, module_id)
);

-- Every quiz attempt (training record kept on file)
CREATE TABLE IF NOT EXISTS learning_quiz_attempts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id TEXT REFERENCES team(id) NOT NULL,
  module_id TEXT NOT NULL,
  score INTEGER NOT NULL,                     -- percent
  correct INTEGER NOT NULL,
  total INTEGER NOT NULL,
  passed BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Passport stamps, signed by a Lead/Admin (or 'auto' when earned in the Learning Zone)
CREATE TABLE IF NOT EXISTS passport_stamps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id TEXT REFERENCES team(id) NOT NULL,
  task_id TEXT NOT NULL,
  signed_by TEXT,                             -- team.id of trainer
  signed_by_name TEXT,
  notes TEXT,
  stamped_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (team_member_id, task_id)
);

-- Typed-name acknowledgments (handbook, cell phone policy, team app policy)
CREATE TABLE IF NOT EXISTS learning_acknowledgments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id TEXT REFERENCES team(id) NOT NULL,
  doc_id TEXT NOT NULL,                       -- includes policy version/date
  typed_name TEXT NOT NULL,
  signed_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (team_member_id, doc_id)
);

CREATE INDEX IF NOT EXISTS idx_learning_progress_member ON learning_progress(team_member_id);
CREATE INDEX IF NOT EXISTS idx_learning_attempts_member ON learning_quiz_attempts(team_member_id);
CREATE INDEX IF NOT EXISTS idx_passport_member ON passport_stamps(team_member_id);

ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE passport_stamps ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_acknowledgments ENABLE ROW LEVEL SECURITY;

-- Same pattern as the rest of the app: signed-in users can read/write.
CREATE POLICY "learning_progress auth all" ON learning_progress FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "learning_attempts auth read" ON learning_quiz_attempts FOR SELECT TO authenticated USING (true);
CREATE POLICY "learning_attempts auth insert" ON learning_quiz_attempts FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "passport_stamps auth all" ON passport_stamps FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "learning_acks auth read" ON learning_acknowledgments FOR SELECT TO authenticated USING (true);
CREATE POLICY "learning_acks auth insert" ON learning_acknowledgments FOR INSERT TO authenticated WITH CHECK (true);
