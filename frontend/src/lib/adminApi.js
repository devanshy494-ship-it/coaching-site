import { API_BASE_URL } from './api';

const TOKEN_KEY = 'zenith_admin_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function isLoggedIn() {
  return Boolean(getToken());
}

async function handleResponse(res) {
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) clearToken();
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function adminLogin(email, password) {
  const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await handleResponse(res);
  setToken(data.token);
  return data;
}

// --- Generic authenticated JSON request (banners) ---
async function authedJson(path, method, body) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: body ? JSON.stringify(body) : undefined,
  });
  return handleResponse(res);
}

// --- Generic authenticated multipart request (toppers, faculty — file uploads) ---
async function authedForm(path, method, formData) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: { ...authHeaders() }, // don't set Content-Type — browser sets multipart boundary
    body: formData,
  });
  return handleResponse(res);
}

// --- Public reads (no auth needed, but routed through here for consistency) ---
async function publicJson(path) {
  const res = await fetch(`${API_BASE_URL}${path}`);
  return handleResponse(res);
}

// Toppers
export const listToppers = () => publicJson('/api/toppers');
export const createTopper = (formData) => authedForm('/api/toppers', 'POST', formData);
export const updateTopper = (id, formData) => authedForm(`/api/toppers/${id}`, 'PUT', formData);
export const deleteTopper = (id) => authedForm(`/api/toppers/${id}`, 'DELETE');

// Faculty
export const listFaculty = () => publicJson('/api/faculty');
export const createFaculty = (formData) => authedForm('/api/faculty', 'POST', formData);
export const updateFaculty = (id, formData) => authedForm(`/api/faculty/${id}`, 'PUT', formData);
export const deleteFaculty = (id) => authedForm(`/api/faculty/${id}`, 'DELETE');

// Banners
export const listBanners = () => publicJson('/api/banners');
export const createBanner = (body) => authedJson('/api/banners', 'POST', body);
export const updateBanner = (id, body) => authedJson(`/api/banners/${id}`, 'PUT', body);
export const deleteBanner = (id) => authedJson(`/api/banners/${id}`, 'DELETE');

// Enquiries (admin read-only)
export const listEnquiries = () => authedJson('/api/enquiries', 'GET');
