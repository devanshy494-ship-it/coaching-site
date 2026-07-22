# Zenith Academy \u2014 Coaching Center Website

A marketing website for a single-location coaching center covering JEE, NEET,
MHT-CET, and 11th/12th board exam preparation.

## Project structure

```
coaching-site/
  frontend/   React + Vite + Tailwind (public site + admin UI)
  backend/    Express + Supabase (API, auth, file storage)
```

Frontend and backend are kept separate on purpose, so each can be deployed
independently (e.g. frontend on Vercel/Netlify, backend on Render/Railway).

## What's built so far

- Public site: Home, About, Courses, Results, Faculty, Admissions, Contact
- Sticky navbar, auto-sliding hero banner, animated stats strip
- Toppers section with exam-category filters (JEE / NEET / MHT-CET / Boards)
- Faculty cards with delayed autoplay video (hover on desktop, in-viewport on mobile)
- Enquiry form with client-side validation
- Admin login + full dashboard (reachable only via a quiet footer link,
  opens in a new tab, not in the main nav): add/edit/delete UI for Toppers,
  Faculty (with photo + video upload), and Hero Banners, plus a read-only
  view of Admissions enquiry submissions
- Backend: REST API for toppers/faculty/banners/enquiries, JWT-protected
  admin routes, image/video upload to Supabase Storage, rate limiting on
  login and enquiry submission, security headers via Helmet

**Currently using mock data.** The frontend reads from `src/lib/api.js`,
which returns local mock data for now. Once the backend is deployed and
Supabase tables exist, only that one file needs to change (swap each
function for a real `fetch()` call) \u2014 no component changes needed.

## Running locally

### 1. Supabase setup
1. Create a project at supabase.com
2. Open the SQL Editor and run `backend/supabase-schema.sql`
3. Create a public Storage bucket named `media`
4. Copy your Project URL and `service_role` key (Project Settings > API)

### 2. Backend
```
cd backend
cp .env.example .env       # fill in SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
npm install
npm run dev                # runs on http://localhost:4000
```

To set the admin password, generate a bcrypt hash and put it in `.env`:
```
node -e "console.log(require('bcrypt').hashSync('yourpassword', 10))"
```

### 3. Frontend
```
cd frontend
cp .env.example .env       # VITE_API_BASE_URL=http://localhost:4000
npm install
npm run dev                # runs on http://localhost:5173
```

Visit `/admin` (opens in new tab from the footer link) to reach the admin
login.

## Still to do
- Wire `frontend/src/lib/api.js` (the *public* site data) to the real backend
  \u2014 note this is separate from `adminApi.js`, which already talks to the
  real backend for login and all admin CRUD
- Replace mock topper/faculty/banner data on the public pages with real content
  added through the admin dashboard
- Add a real map embed on the Contact page
- Deploy both folders and update `FRONTEND_URL` / `VITE_API_BASE_URL` env vars

## Note on the admin dashboard
The admin login and dashboard (Toppers/Faculty/Banners/Enquiries) already
call the real backend \u2014 they need `backend` running with valid Supabase
credentials to work, they do **not** use mock data. The *public* site pages
(Home, Results, Faculty, etc.) still use mock data until `api.js` is wired up
as described above. This means: right now, anything you add via the admin
dashboard is saved for real in Supabase, but won't show up on the public
pages until that last wiring step is done.
