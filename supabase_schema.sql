-- ===================================================
-- SKRIP DATABASE SUPABASE SISTEM PAKAR KULIT WAJAH
-- Jalankan skrip ini di Supabase Dashboard -> SQL Editor
-- ===================================================

-- 1. Tabel Admin Users (Akun Login Admin/Pakar)
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'admin',
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Akun Default Admin (Username: admin, Password: 1234)
INSERT INTO public.admin_users (username, password)
VALUES ('admin', '1234')
ON CONFLICT (username) DO NOTHING;

-- 2. Tabel Symptoms (Dataset 20 Gejala Kulit Wajah)
CREATE TABLE IF NOT EXISTS public.symptoms (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL,
    name TEXT NOT NULL
);

INSERT INTO public.symptoms (id, code, name) VALUES
('G001', 'G001', 'Tidak berminyak'),
('G002', 'G002', 'Segar dan halus'),
('G003', 'G003', 'Bahan-bahan kosmetik mudah menempel di kulit'),
('G004', 'G004', 'Terlihat sehat'),
('G005', 'G005', 'Tidak berjerawat'),
('G006', 'G006', 'Mudah dalam memilih kosmetik'),
('G007', 'G007', 'Pori-pori kulit besar terutama di area hidung, pipi, dagu'),
('G008', 'G008', 'Kulit di bagian wajah terlihat mengkilat'),
('G009', 'G009', 'Sering ditumbuhi jerawat'),
('G010', 'G010', 'Kulit kelihatan kering sekali'),
('G011', 'G011', 'Pori-pori halus'),
('G012', 'G012', 'Tekstur kulit wajah tipis'),
('G013', 'G013', 'Cepat menampakkan kerutan-kerutan'),
('G014', 'G014', 'Sebagian kulit kelihatan berminyak'),
('G015', 'G015', 'Sebagian kulit kelihatan kering'),
('G016', 'G016', 'Kadang berjerawat'),
('G017', 'G017', 'Susah mendapat hasil polesan kosmetik yang sempurna'),
('G018', 'G018', 'Mudah alergi'),
('G019', 'G019', 'Mudah iritasi dan terluka'),
('G020', 'G020', 'Kulit mudah terlihat kemerahan')
ON CONFLICT (id) DO NOTHING;

-- 3. Tabel Skin Types (Dataset 5 Jenis Kulit, Bobot CF Pakar & Solusi Perawatan)
CREATE TABLE IF NOT EXISTS public.skin_types (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    symptoms JSONB NOT NULL,
    solutions JSONB NOT NULL,
    color TEXT NOT NULL
);

INSERT INTO public.skin_types (id, name, description, symptoms, solutions, color) VALUES
(
    'K01',
    'Kulit Normal',
    'Kulit wajah yang seimbang antara kadar air dan minyak, kenyal, segar, dan jarang bermasalah.',
    '{"G001": 0.8, "G002": 0.8, "G003": 0.8, "G004": 0.8, "G005": 0.8, "G006": 0.8, "G011": 0.8}'::jsonb,
    '["Membersihkan wajah cukup dengan air, ketika kulit wajah dalam keadaan tanpa make up.", "Jika kulit wajah dalam keadaan bermakeup, bisa dibersihkan menggunakan milk cleanser, face tonic dan facial foam.", "Bisa menggunakan face tonic dan krim pelembab, ketika musim panas. Karena di musim panas kulit normal akan terasa agak kering.", "Perawatan facial di klinik kecantikan diperlukan sewaktu-waktu saja, cukup 1 kali dalam 3 bulan.", "Menggunakan krim tabir surya untuk melindungi dari panas sinar matahari."]'::jsonb,
    '#10B981'
),
(
    'K02',
    'Kulit Berminyak',
    'Kulit dengan produksi sebum berlebih yang cenderung mengkilat dan rentan ditumbuhi jerawat.',
    '{"G007": 0.8, "G008": 0.8, "G009": 0.8, "G016": 0.8}'::jsonb,
    '["Membersihkan wajah menggunakan facial foam, kemudian dibilas sampai bersih.", "Setelah mencuci wajah, gunakan face tonic untuk menyegarkan dan meringkas pori-pori."]'::jsonb,
    '#F59E0B'
),
(
    'K03',
    'Kulit Kering',
    'Kulit yang kekurangan kelembapan alami, terasa kaku/tertarik, dan mudah timbul garis halus.',
    '{"G001": 0.6, "G005": 0.6, "G010": 0.8, "G011": 0.6, "G012": 0.6}'::jsonb,
    '["Gunakan krim pelembap sesering mungkin, baik pada siang maupun malam hari.", "Gunakan tabir surya pada siang hari, karena kulit kering ini sangat mudah terkena flek kecokelatan.", "Jangan terlalu sering menggunakan sabun wajah agar kelembapan alami tidak terangkat."]'::jsonb,
    '#3B82F6'
),
(
    'K04',
    'Kulit Kombinasi',
    'Kombinasi antara area berminyak (biasanya T-Zone: dahi, hidung, chin) dan area kering/normal.',
    '{"G007": 0.6, "G014": 0.4, "G015": 0.6, "G016": 0.4, "G017": 0.6}'::jsonb,
    '["Gunakan selalu facial foam, milk cleanser dan face tonic yang cocok untuk kulit kombinasi.", "Lakukan perawatan facial di salon kecantikan sebulan sekali.", "Oleskan tipis-tipis krim atau lotion pencegah komedo pada malam hari."]'::jsonb,
    '#8B5CF6'
),
(
    'K05',
    'Kulit Sensitif',
    'Kulit yang mudah bereaksi, memerah, gatal, atau iritasi akibat pemakaian kosmetik atau perubahan cuaca.',
    '{"G012": 0.8, "G018": 0.8, "G019": 0.8, "G020": 0.8}'::jsonb,
    '["Perawatan kulit sensitif ditujukan untuk melindungi kulit serta mengurangi dan menanggulangi iritasi.", "Diperlukan bantuan dokter kulit atau dermatolog untuk memeriksanya dalam tes alergi-imunologi.", "Apabila dideteksi alergi, maka biasanya pasien akan diberi beberapa allergen untuk mengetahui kadar sensitivitas kulit."]'::jsonb,
    '#EC4899'
)
ON CONFLICT (id) DO NOTHING;

-- 4. Tabel Diagnosis History (Riwayat Diagnosa Pasien)
CREATE TABLE IF NOT EXISTS public.diagnosis_history (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_name TEXT DEFAULT 'Pasien',
    answers JSONB NOT NULL,
    top_skin_type TEXT NOT NULL,
    confidence_percent NUMERIC NOT NULL,
    final_cf NUMERIC NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Kebijakan Akses Publik (RLS Policies)
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.symptoms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skin_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnosis_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow all on admin_users" ON public.admin_users;
CREATE POLICY "Allow all on admin_users" ON public.admin_users FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow all on symptoms" ON public.symptoms;
CREATE POLICY "Allow all on symptoms" ON public.symptoms FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow all on skin_types" ON public.skin_types;
CREATE POLICY "Allow all on skin_types" ON public.skin_types FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow all on diagnosis_history" ON public.diagnosis_history;
CREATE POLICY "Allow all on diagnosis_history" ON public.diagnosis_history FOR ALL USING (true) WITH CHECK (true);
