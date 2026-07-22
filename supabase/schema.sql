-- ============================================
-- ART GALLERY OF YOU — SUPABASE SCHEMA
-- ============================================
-- Jalankan SQL ini di Supabase > SQL Editor

-- Table: galleries
-- Simpan semua data gallery yang dibuat oleh pengguna
CREATE TABLE galleries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),

  -- Identiti
  receiver_name TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  watermark_text TEXT DEFAULT 'GALLERY',

  -- Tema
  theme_name TEXT DEFAULT 'pink-romance',
  theme_bg TEXT DEFAULT '#FFF8FB',
  theme_surface TEXT DEFAULT '#FFFFFF',
  theme_primary TEXT DEFAULT '#F8BBD9',
  theme_accent TEXT DEFAULT '#EC4899',
  theme_text TEXT DEFAULT '#2D2D2D',

  -- Room 1 (First Sketch)
  room_one_title TEXT DEFAULT 'The First Sketch',
  room_one_text TEXT,
  room_one_image_url TEXT,

  -- Room 2 (Soundtrack)
  room_two_title TEXT DEFAULT 'The Soundtrack',
  room_two_text TEXT,
  room_two_song_url TEXT,

  -- Room 3 (Inspiration)
  room_three_quote1 TEXT,
  room_three_quote2 TEXT,
  room_three_image1_url TEXT,
  room_three_image2_url TEXT,
  room_three_image3_url TEXT,

  -- Room 4 (Letter)
  room_four_title TEXT DEFAULT 'A Letter For You',
  letter_salutation TEXT,
  letter_body TEXT,
  letter_highlight_bold TEXT,
  letter_highlight_italic TEXT,
  letter_ending TEXT,
  letter_sign_off TEXT,

  -- Room 5 (Confession)
  confession_name TEXT,
  confession_text1 TEXT,
  confession_text2 TEXT,

  -- Meta
  view_count INT DEFAULT 0
);

-- Enable Row Level Security
ALTER TABLE galleries ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can READ a gallery (public shareable link)
CREATE POLICY "Public galleries are viewable by everyone"
ON galleries FOR SELECT
USING (true);

-- Policy: Anyone can INSERT a new gallery (no auth needed for MVP)
CREATE POLICY "Anyone can create a gallery"
ON galleries FOR INSERT
WITH CHECK (true);

-- Policy: Anyone can UPDATE view count
CREATE POLICY "Anyone can update view count"
ON galleries FOR UPDATE
USING (true)
WITH CHECK (true);

-- Storage Bucket: gallery-images
-- (Buat bucket ini manual di Supabase > Storage > New Bucket)
-- Nama bucket: gallery-images
-- Public: YES
