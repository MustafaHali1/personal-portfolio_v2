-- ========================================================
-- Mustafa Hali Portfolio v2 — Supabase PostgreSQL Şeması
-- ========================================================

CREATE TABLE IF NOT EXISTS portfolyo_ayarlar (
  id TEXT PRIMARY KEY,
  icerik JSONB NOT NULL,
  guncellenme_tarihi TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE portfolyo_ayarlar ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Portfolyo verisini herkes okuyabilir" 
ON portfolyo_ayarlar FOR SELECT 
USING (true);

CREATE POLICY "Sadece giris yapmis admin yazabilir" 
ON portfolyo_ayarlar FOR ALL 
TO authenticated
USING (true)
WITH CHECK (true);
