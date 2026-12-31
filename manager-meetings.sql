-- Weekly AGM Meeting + password safety. Run once in the Supabase SQL Editor, after shift-notes.sql. Safe to run again.
-- Only the people listed in agm_meeting_people() can open it, and only after they've replaced the shared starter password.

-- 1. Who is asking?
CREATE OR REPLACE FUNCTION is_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM team
    WHERE lower(email) = lower(auth.jwt() ->> 'email') AND role = 'Admin' AND is_active IS NOT FALSE
  );
$$;

-- Is the signed-in person still on the password everyone is given at the start?
CREATE OR REPLACE FUNCTION uses_starter_password() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, extensions AS $$
  SELECT coalesce((
    SELECT encrypted_password = crypt('Domes2026!', encrypted_password)
    FROM auth.users WHERE lower(email) = lower(auth.jwt() ->> 'email') LIMIT 1
  ), false);
$$;

-- The people in the weekly AGM Meeting: owner, GM, both AGMs and the 30 Percent Rule coach.
-- By name, not role, so making someone an Admin doesn't let them in. To add or remove someone, edit this list and run it again.
CREATE OR REPLACE FUNCTION agm_meeting_people() RETURNS SETOF team
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT * FROM team WHERE is_active IS NOT FALSE AND role = 'Admin' AND lower(email) IN (
    'jennifer@domesdispensary.com',
    'david@domesdispensary.com',
    'cpoplar@domesdispensary.com',
    'ecichinsky@domesdispensary.com',
    'josh@30percentrule.com'
  );
$$;

CREATE OR REPLACE FUNCTION in_agm_meeting() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM agm_meeting_people() WHERE lower(email) = lower(auth.jwt() ->> 'email'));
$$;

CREATE OR REPLACE FUNCTION can_see_meetings() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, extensions AS $$
  SELECT in_agm_meeting() AND NOT uses_starter_password();
$$;

-- 2. Only an Admin can make someone an Admin, or change an Admin's role, email or active status.
--    (Leads can still manage everyone else, as before.)
CREATE OR REPLACE FUNCTION guard_team_roles() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE protected_change boolean; admin_row boolean;
BEGIN
  IF coalesce(auth.jwt() ->> 'role', '') IN ('authenticated', 'anon') THEN
    IF TG_OP = 'UPDATE' THEN
      protected_change := NEW.role IS DISTINCT FROM OLD.role OR NEW.email IS DISTINCT FROM OLD.email
        OR NEW.is_active IS DISTINCT FROM OLD.is_active OR NEW.id IS DISTINCT FROM OLD.id;
      admin_row := OLD.role = 'Admin' OR NEW.role = 'Admin';
    ELSIF TG_OP = 'INSERT' THEN
      protected_change := true; admin_row := NEW.role = 'Admin';
    ELSE
      protected_change := true; admin_row := OLD.role = 'Admin';
    END IF;
    IF protected_change AND NOT is_lead_or_admin() THEN
      RAISE EXCEPTION 'Only Leads and Admins can change roles, emails or active status';
    END IF;
    IF protected_change AND coalesce(admin_row, false) AND NOT is_admin() THEN
      RAISE EXCEPTION 'Only an Admin can add or change an Admin';
    END IF;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END $$;

-- 3. Meetings
CREATE TABLE IF NOT EXISTS manager_meetings (
  id UUID PRIMARY KEY,
  meeting_date DATE NOT NULL,
  data JSONB NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_by_name TEXT NOT NULL,
  updated_by_name TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ
);
ALTER TABLE manager_meetings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON manager_meetings FROM anon, authenticated;
GRANT SELECT ON manager_meetings TO authenticated;
DROP POLICY IF EXISTS "admins read meetings" ON manager_meetings;
CREATE POLICY "admins read meetings" ON manager_meetings FOR SELECT TO authenticated USING ((SELECT can_see_meetings()));

-- Problem-solving actions from a meeting go on the same Needs Action list as Shift Notes
ALTER TABLE shift_note_actions ALTER COLUMN note_id DROP NOT NULL;
ALTER TABLE shift_note_actions ADD COLUMN IF NOT EXISTS meeting_id UUID REFERENCES manager_meetings(id) ON DELETE CASCADE;

-- Save. Returns the new version, or null if someone else saved since p_version (the app then merges and retries).
CREATE OR REPLACE FUNCTION save_manager_meeting(p_id UUID, p_version INTEGER, p_date DATE, p_data JSONB) RETURNS INTEGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE who TEXT; new_version INTEGER;
BEGIN
  IF NOT can_see_meetings() THEN RAISE EXCEPTION 'This meeting is only for the people in it'; END IF;
  SELECT full_name INTO who FROM team WHERE lower(email) = lower(auth.jwt() ->> 'email') AND is_active IS NOT FALSE LIMIT 1;
  IF p_version = 0 THEN
    INSERT INTO manager_meetings (id, meeting_date, data, created_by_name, updated_by_name)
    VALUES (p_id, p_date, p_data, who, who) ON CONFLICT (id) DO NOTHING RETURNING version INTO new_version;
    RETURN new_version;
  END IF;
  IF EXISTS (SELECT 1 FROM manager_meetings WHERE id = p_id AND finished_at IS NOT NULL) THEN
    RAISE EXCEPTION 'This meeting is finished. Reopen it to make changes';
  END IF;
  UPDATE manager_meetings SET data = p_data, meeting_date = p_date, version = version + 1, updated_by_name = who, updated_at = now()
  WHERE id = p_id AND version = p_version RETURNING version INTO new_version;
  RETURN new_version;
END $$;

CREATE OR REPLACE FUNCTION finish_manager_meeting(p_id UUID, p_finished BOOLEAN) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE m manager_meetings%ROWTYPE;
BEGIN
  IF NOT can_see_meetings() THEN RAISE EXCEPTION 'This meeting is only for the people in it'; END IF;
  UPDATE manager_meetings SET finished_at = CASE WHEN p_finished THEN now() END, version = version + 1
  WHERE id = p_id RETURNING * INTO m;
  IF NOT FOUND THEN RAISE EXCEPTION 'Meeting not found'; END IF;
  IF p_finished THEN
    IF coalesce(trim(m.data #>> '{focus,focus}'), '') = '' THEN RAISE EXCEPTION 'Set the focus before finishing'; END IF;
    DELETE FROM shift_note_actions WHERE meeting_id = p_id AND done_at IS NULL
      AND id NOT IN (SELECT (x->>'id')::uuid FROM jsonb_array_elements(m.data->'problems') x WHERE coalesce(trim(x->>'what'), '') <> '');
    INSERT INTO shift_note_actions (id, meeting_id, what, owner_name, due_date)
    SELECT (x->>'id')::uuid, p_id, trim(x->>'what'), x->>'who', (x->>'by')::date
    FROM jsonb_array_elements(m.data->'problems') x WHERE coalesce(trim(x->>'what'), '') <> ''
    ON CONFLICT (id) DO UPDATE SET what = EXCLUDED.what, owner_name = EXCLUDED.owner_name, due_date = EXCLUDED.due_date
      WHERE shift_note_actions.meeting_id = p_id;
  END IF;
END $$;

-- The one part of a meeting the whole team sees: this week's focus
CREATE OR REPLACE FUNCTION current_focus() RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('focus', data #>> '{focus,focus}', 'great', data #>> '{focus,great}')
  FROM manager_meetings WHERE finished_at IS NOT NULL ORDER BY meeting_date DESC, finished_at DESC LIMIT 1;
$$;

REVOKE EXECUTE ON FUNCTION save_manager_meeting(UUID, INTEGER, DATE, JSONB), finish_manager_meeting(UUID, BOOLEAN), current_focus(), uses_starter_password(), can_see_meetings(), is_admin(), in_agm_meeting() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION agm_meeting_people() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION save_manager_meeting(UUID, INTEGER, DATE, JSONB), finish_manager_meeting(UUID, BOOLEAN), current_focus(), uses_starter_password(), can_see_meetings(), is_admin(), in_agm_meeting() TO authenticated;

NOTIFY pgrst, 'reload schema';

-- Everyone's password status, and who is in the AGM Meeting
SELECT t.full_name, t.role,
  CASE WHEN u.id IS NULL THEN 'no login yet'
       WHEN u.encrypted_password = extensions.crypt('Domes2026!', u.encrypted_password) THEN 'STARTER - needs to change'
       ELSE 'own password' END AS password,
  CASE WHEN t.id IN (SELECT id FROM agm_meeting_people()) THEN 'yes' ELSE '' END AS in_agm_meeting
FROM team t LEFT JOIN auth.users u ON lower(u.email) = lower(t.email)
WHERE t.is_active IS NOT FALSE ORDER BY in_agm_meeting DESC, t.role, t.full_name;
