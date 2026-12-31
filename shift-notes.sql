-- Shift Notes. Run once in the Supabase SQL Editor. Safe to run again.
-- Leads and Admins can read notes. All writing goes through the functions below, which check who is asking.

-- 1. Who is asking?
CREATE OR REPLACE FUNCTION is_lead_or_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM team
    WHERE lower(email) = lower(auth.jwt() ->> 'email')
      AND role IN ('Lead', 'Admin') AND is_active IS NOT FALSE
  );
$$;

-- The people who sign off on notes (GM and owner)
CREATE OR REPLACE FUNCTION is_note_reader() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT is_lead_or_admin()
    AND lower(auth.jwt() ->> 'email') IN ('jennifer@domesdispensary.com', 'david@domesdispensary.com');
$$;

-- 2. Only Leads/Admins may add staff or change anyone's role, email or active status from the app.
--    Without this, someone could give themselves the Lead role and read the notes.
CREATE OR REPLACE FUNCTION guard_team_roles() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF coalesce(auth.jwt() ->> 'role', '') IN ('authenticated', 'anon') AND NOT is_lead_or_admin() THEN
    IF TG_OP <> 'UPDATE' THEN
      RAISE EXCEPTION 'Only Leads and Admins can add or remove team members';
    ELSIF NEW.role IS DISTINCT FROM OLD.role OR NEW.email IS DISTINCT FROM OLD.email
       OR NEW.is_active IS DISTINCT FROM OLD.is_active OR NEW.id IS DISTINCT FROM OLD.id THEN
      RAISE EXCEPTION 'Only Leads and Admins can change roles, emails or active status';
    END IF;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS guard_team_roles ON team;
CREATE TRIGGER guard_team_roles BEFORE INSERT OR UPDATE OR DELETE ON team
  FOR EACH ROW EXECUTE FUNCTION guard_team_roles();

-- 3. Tables
CREATE TABLE IF NOT EXISTS shift_notes (
  id UUID PRIMARY KEY,
  shift_date DATE NOT NULL,
  shift TEXT NOT NULL CHECK (shift IN ('Open', 'Mid', 'Close')),
  lead_id TEXT NOT NULL REFERENCES team(id),
  lead_name TEXT NOT NULL,
  top_three JSONB NOT NULL DEFAULT '[]',
  wins TEXT NOT NULL,
  guest_feedback TEXT NOT NULL,
  team_concerns TEXT NOT NULL,
  stock TEXT NOT NULL,
  systems TEXT NOT NULL,
  drawers_balanced BOOLEAN NOT NULL,
  drawers JSONB NOT NULL DEFAULT '[]',
  focus TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  read_by_name TEXT,
  read_at TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS shift_note_actions (
  id UUID PRIMARY KEY,
  note_id UUID NOT NULL REFERENCES shift_notes(id) ON DELETE CASCADE,
  what TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  due_date DATE NOT NULL,
  done_at TIMESTAMPTZ,
  done_by_name TEXT
);
CREATE INDEX IF NOT EXISTS idx_shift_notes_date ON shift_notes(shift_date DESC);
CREATE INDEX IF NOT EXISTS idx_shift_note_actions_note ON shift_note_actions(note_id);

ALTER TABLE shift_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE shift_note_actions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON shift_notes, shift_note_actions FROM anon, authenticated;
GRANT SELECT ON shift_notes, shift_note_actions TO authenticated;
DROP POLICY IF EXISTS "leads read notes" ON shift_notes;
CREATE POLICY "leads read notes" ON shift_notes FOR SELECT TO authenticated USING (is_lead_or_admin());
DROP POLICY IF EXISTS "leads read actions" ON shift_note_actions;
CREATE POLICY "leads read actions" ON shift_note_actions FOR SELECT TO authenticated USING (is_lead_or_admin());

-- 4. Save a note and its action items together. The writer can edit until it has been read.
CREATE OR REPLACE FUNCTION save_shift_note(p_id UUID, p_note JSONB, p_actions JSONB) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE me team%ROWTYPE; old_note shift_notes%ROWTYPE;
BEGIN
  IF NOT is_lead_or_admin() THEN RAISE EXCEPTION 'Only Leads and Admins can write shift notes'; END IF;
  SELECT * INTO me FROM team WHERE lower(email) = lower(auth.jwt() ->> 'email') AND is_active IS NOT FALSE LIMIT 1;

  SELECT * INTO old_note FROM shift_notes WHERE id = p_id FOR UPDATE;
  IF FOUND THEN
    IF old_note.lead_id <> me.id THEN RAISE EXCEPTION 'Only the person who wrote this note can edit it'; END IF;
    IF old_note.read_at IS NOT NULL THEN RAISE EXCEPTION 'This note has been read and can no longer be edited'; END IF;
  END IF;

  INSERT INTO shift_notes (id, shift_date, shift, lead_id, lead_name, top_three, wins, guest_feedback,
    team_concerns, stock, systems, drawers_balanced, drawers, focus)
  VALUES (p_id, (p_note->>'shift_date')::date, p_note->>'shift', me.id, me.full_name, p_note->'top_three',
    p_note->>'wins', p_note->>'guest_feedback', p_note->>'team_concerns', p_note->>'stock', p_note->>'systems',
    (p_note->>'drawers_balanced')::boolean, p_note->'drawers', p_note->>'focus')
  ON CONFLICT (id) DO UPDATE SET
    shift_date = EXCLUDED.shift_date, shift = EXCLUDED.shift, top_three = EXCLUDED.top_three, wins = EXCLUDED.wins,
    guest_feedback = EXCLUDED.guest_feedback, team_concerns = EXCLUDED.team_concerns, stock = EXCLUDED.stock,
    systems = EXCLUDED.systems, drawers_balanced = EXCLUDED.drawers_balanced, drawers = EXCLUDED.drawers,
    focus = EXCLUDED.focus, updated_at = now();

  DELETE FROM shift_note_actions WHERE note_id = p_id
    AND id NOT IN (SELECT (a->>'id')::uuid FROM jsonb_array_elements(p_actions) a);
  INSERT INTO shift_note_actions (id, note_id, what, owner_name, due_date)
  SELECT (a->>'id')::uuid, p_id, a->>'what', a->>'owner_name', (a->>'due_date')::date
  FROM jsonb_array_elements(p_actions) a
  ON CONFLICT (id) DO UPDATE SET what = EXCLUDED.what, owner_name = EXCLUDED.owner_name, due_date = EXCLUDED.due_date
    WHERE shift_note_actions.note_id = p_id;
END $$;

CREATE OR REPLACE FUNCTION mark_shift_note_read(p_id UUID) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_note_reader() THEN RAISE EXCEPTION 'Only the GM or an owner can mark a note read'; END IF;
  UPDATE shift_notes SET read_at = now(),
    read_by_name = (SELECT full_name FROM team WHERE lower(email) = lower(auth.jwt() ->> 'email') LIMIT 1)
  WHERE id = p_id AND read_at IS NULL;
END $$;

CREATE OR REPLACE FUNCTION set_shift_action_done(p_id UUID, p_done BOOLEAN) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_lead_or_admin() THEN RAISE EXCEPTION 'Only Leads and Admins can update action items'; END IF;
  UPDATE shift_note_actions SET
    done_at = CASE WHEN p_done THEN now() END,
    done_by_name = CASE WHEN p_done THEN (SELECT full_name FROM team WHERE lower(email) = lower(auth.jwt() ->> 'email') LIMIT 1) END
  WHERE id = p_id;
END $$;

REVOKE EXECUTE ON FUNCTION save_shift_note(UUID, JSONB, JSONB), mark_shift_note_read(UUID), set_shift_action_done(UUID, BOOLEAN) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION save_shift_note(UUID, JSONB, JSONB), mark_shift_note_read(UUID), set_shift_action_done(UUID, BOOLEAN), is_lead_or_admin(), is_note_reader() TO authenticated;

NOTIFY pgrst, 'reload schema';

-- Who can use Shift Notes. "marks_read" should be true for Jennie and David only.
SELECT full_name, role, email,
  lower(email) IN ('jennifer@domesdispensary.com', 'david@domesdispensary.com') AS marks_read
FROM team WHERE is_active IS NOT FALSE AND role IN ('Lead', 'Admin') ORDER BY marks_read DESC, role, full_name;
