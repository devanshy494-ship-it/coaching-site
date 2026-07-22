// Central place for all public-site data fetching. This now calls the real
// backend (Express + Supabase) instead of local mock data. Admin-side CRUD
// calls live separately in adminApi.js.
//
// The backend returns snake_case fields (exam_tag, photo_url, video_url,
// cta_label) matching the Supabase column names -- this file maps them to
// the camelCase shape the components expect, so components never need to
// know about the backend's field naming.

import { stats as mockStats } from '../data/mockData';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

async function getJson(path) {
  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Failed to load ${path} (${res.status})`);
  }
  return res.json();
}

export async function getToppers() {
  const data = await getJson('/api/toppers');
  return data.map((t) => ({
    id: t.id,
    name: t.name,
    examTag: t.exam_tag,
    course: t.course,
    result: t.result,
    category: t.category,
    photo: t.photo_url,
  }));
}

export async function getFaculty() {
  const data = await getJson('/api/faculty');
  return data.map((f) => ({
    id: f.id,
    name: f.name,
    subject: f.subject,
    experience: f.experience,
    photo: f.photo_url,
    videoUrl: f.video_url,
  }));
}

export async function getHeroBanners() {
  const data = await getJson('/api/banners');
  return data.map((b) => ({
    id: b.id,
    heading: b.heading,
    subheading: b.subheading,
    ctaLabel: b.cta_label,
  }));
}

// No admin-managed "stats" table yet -- these stay as fixed figures you can
// edit directly in mockData.js until/unless you want them admin-editable too.
export async function getStats() {
  return Promise.resolve(mockStats);
}

export async function submitEnquiry(data) {
  const res = await fetch(`${API_BASE_URL}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(result.error || 'Failed to submit enquiry.');
  }
  return result;
}