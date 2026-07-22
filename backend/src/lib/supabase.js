const { createClient } = require('@supabase/supabase-js');

// Use the SERVICE ROLE key here (never the anon key) since this runs only on
// the trusted backend server. Never expose the service role key to the
// frontend — the frontend, if it needs direct Supabase access, should use
// the anon key with Row Level Security policies instead.
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn(
    '[supabase] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not set. ' +
      'Add them to backend/.env before running real queries.'
  );
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

module.exports = supabase;
