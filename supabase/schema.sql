-- ==============================================================================
-- FrameVision AI — Supabase Database & Storage Setup
-- ==============================================================================
-- This script sets up the designs table, indexes, and storage security policies
-- for cloud persistence of sketch uploads and photorealistic Gemini renders.
-- ==============================================================================

-- 1. Create the designs table
create table if not exists public.designs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  original_sketch text not null,      -- Public storage URL or base64 data URI
  generated_image text not null,      -- Public storage URL or base64 data URI
  material text not null,             -- Acetate, Metal, Titanium
  frame_colour text not null,         -- Black, Silver, Gold, Brown, Transparent, Tortoiseshell
  finish text not null,               -- Matte, Glossy, Transparent
  lens_tint text not null,            -- Clear, Forest Green, Midnight Blue, Liquid Silver
  model_version text default 'gemini-3.1-flash-image',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Create index on created_at for fast retrieval of latest designs
create index if not exists idx_designs_created_at on public.designs (created_at desc);

-- 3. Enable Row Level Security (RLS)
alter table public.designs enable row level security;

-- 4. RLS Policies
-- Allow anyone to read saved designs
create policy "Allow public read access to designs"
  on public.designs
  for select
  using (true);

-- Allow anyone to insert a new design
create policy "Allow public insert of designs"
  on public.designs
  for insert
  with check (true);

-- Allow anyone to delete a design by ID
create policy "Allow public delete of designs"
  on public.designs
  for delete
  using (true);

-- ==============================================================================
-- 5. Supabase Storage Setup (Buckets)
-- ==============================================================================
-- In the Supabase Dashboard:
-- 1. Navigate to Storage -> Buckets.
-- 2. Create a new public bucket named: "eyewear-designs"
-- 3. In the bucket configuration, check "Public Bucket" to allow public image URLs.
-- 4. Under Storage Policies for "eyewear-designs":
--    - Allow SELECT (Public): bucket_id = 'eyewear-designs'
--    - Allow INSERT (Public): bucket_id = 'eyewear-designs'
--    - Allow DELETE (Public): bucket_id = 'eyewear-designs'

