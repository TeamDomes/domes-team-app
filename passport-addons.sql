-- Add-on passports (Inventory Room, Inventory Audit, Closing SOP).
-- A row here means an Admin has activated that passport for that person. Delete the row to deactivate (stamps are kept).
CREATE TABLE IF NOT EXISTS passport_assignments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id TEXT REFERENCES team(id) NOT NULL,
  passport_id TEXT NOT NULL,
  activated_by TEXT,
  activated_by_name TEXT,
  activated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (team_member_id, passport_id)
);
ALTER TABLE passport_assignments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "passport_assignments auth all" ON passport_assignments FOR ALL TO authenticated USING (true) WITH CHECK (true);
NOTIFY pgrst, 'reload schema';
