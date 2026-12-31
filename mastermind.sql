-- Daily Training Mastermind. Run once in the Supabase SQL Editor, after manager-meetings.sql. Safe to run again.
-- Everyone on the active team can read it. Only Leads and Admins can write it.

CREATE OR REPLACE FUNCTION is_team_member() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM team WHERE lower(email) = lower(auth.jwt() ->> 'email') AND is_active IS NOT FALSE);
$$;

CREATE TABLE IF NOT EXISTS masterminds (
  id UUID PRIMARY KEY,
  mm_date DATE NOT NULL,
  shift TEXT NOT NULL CHECK (shift IN ('Open', 'Mid', 'Close')),
  data JSONB NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_by_name TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (mm_date, shift)
);
CREATE TABLE IF NOT EXISTS mastermind_acks (
  mastermind_id UUID NOT NULL REFERENCES masterminds(id) ON DELETE CASCADE,
  team_member_id TEXT NOT NULL REFERENCES team(id),
  name TEXT NOT NULL,
  acked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (mastermind_id, team_member_id)
);
ALTER TABLE masterminds ENABLE ROW LEVEL SECURITY;
ALTER TABLE mastermind_acks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON masterminds, mastermind_acks FROM anon, authenticated;
GRANT SELECT ON masterminds, mastermind_acks TO authenticated;
DROP POLICY IF EXISTS "team reads masterminds" ON masterminds;
CREATE POLICY "team reads masterminds" ON masterminds FOR SELECT TO authenticated USING ((SELECT is_team_member()));
DROP POLICY IF EXISTS "team reads mastermind acks" ON mastermind_acks;
CREATE POLICY "team reads mastermind acks" ON mastermind_acks FOR SELECT TO authenticated USING ((SELECT is_team_member()));

-- p_version 0 creates it; otherwise it must match, so two Leads can't silently overwrite each other
CREATE OR REPLACE FUNCTION save_mastermind(p_id UUID, p_version INTEGER, p_date DATE, p_shift TEXT, p_data JSONB) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE who TEXT;
BEGIN
  IF NOT is_lead_or_admin() THEN RAISE EXCEPTION 'Only Leads and Admins can write the Mastermind'; END IF;
  SELECT full_name INTO who FROM team WHERE lower(email) = lower(auth.jwt() ->> 'email') AND is_active IS NOT FALSE LIMIT 1;
  IF EXISTS (SELECT 1 FROM masterminds WHERE mm_date = p_date AND shift = p_shift AND id <> p_id) THEN
    RAISE EXCEPTION 'There is already a Mastermind for that day and shift';
  END IF;
  IF p_version = 0 THEN
    INSERT INTO masterminds (id, mm_date, shift, data, updated_by_name) VALUES (p_id, p_date, p_shift, p_data, who)
    ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, mm_date = EXCLUDED.mm_date, shift = EXCLUDED.shift, updated_at = now()
      WHERE masterminds.version = 1 AND masterminds.updated_by_name = who;
  ELSE
    UPDATE masterminds SET data = p_data, mm_date = p_date, shift = p_shift, version = version + 1, updated_by_name = who, updated_at = now()
    WHERE id = p_id AND version = p_version;
  END IF;
  IF NOT FOUND THEN RAISE EXCEPTION 'Someone else changed this Mastermind while you were editing'; END IF;
END $$;

CREATE OR REPLACE FUNCTION ack_mastermind(p_id UUID) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO mastermind_acks (mastermind_id, team_member_id, name)
  SELECT p_id, id, full_name FROM team WHERE lower(email) = lower(auth.jwt() ->> 'email') AND is_active IS NOT FALSE LIMIT 1
  ON CONFLICT DO NOTHING;
END $$;

REVOKE EXECUTE ON FUNCTION save_mastermind(UUID, INTEGER, DATE, TEXT, JSONB), ack_mastermind(UUID), is_team_member() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION save_mastermind(UUID, INTEGER, DATE, TEXT, JSONB), ack_mastermind(UUID), is_team_member() TO authenticated;

NOTIFY pgrst, 'reload schema';
SELECT 'Mastermind is ready' AS result;
