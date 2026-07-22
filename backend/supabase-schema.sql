-- Run this in the Supabase SQL editor (Project > SQL Editor > New query)
-- before starting the backend, so the API has tables to read/write.

create table if not exists toppers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  exam_tag text not null,        -- e.g. "JEE Adv. '25"
  course text,                   -- e.g. "Online Classroom Course"
  result text not null,          -- e.g. "AIR 342" or "99.6 %ile"
  category text not null,        -- one of: JEE, NEET, MHT-CET, BOARDS
  photo_url text,
  created_at timestamptz default now()
);

create table if not exists faculty (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  subject text not null,
  experience text,               -- e.g. "14 yrs"
  photo_url text,
  video_url text,
  created_at timestamptz default now()
);

create table if not exists banners (
  id uuid primary key default gen_random_uuid(),
  heading text not null,
  subheading text,
  cta_label text,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  course text,
  message text,
  created_at timestamptz default now()
);

-- Storage: create a public bucket called "media" for topper/faculty photos
-- and faculty videos (Project > Storage > New bucket > name it "media",
-- mark it public so getPublicUrl() works as used in the backend routes).

-- Row Level Security: the backend uses the service role key, which bypasses
-- RLS, so these tables can stay RLS-disabled for now. If you ever let the
-- frontend query Supabase directly (with the anon key) instead of going
-- through the backend, enable RLS and add read-only policies first.
