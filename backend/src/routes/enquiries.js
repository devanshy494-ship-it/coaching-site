const express = require('express');
const rateLimit = require('express-rate-limit');
const supabase = require('../lib/supabase');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Prevent form-spam / abuse: 5 submissions per 10 min per IP.
const enquiryLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: { error: 'Too many submissions. Please try again later.' },
});

function isValidPhone(phone) {
  return /^[0-9]{10}$/.test(phone);
}

// POST /api/enquiries — public, from the Admissions form
router.post('/', enquiryLimiter, async (req, res) => {
  const { name, phone, email, course, message } = req.body;

  if (!name || !isValidPhone(phone)) {
    return res.status(400).json({ error: 'A valid name and 10-digit phone number are required.' });
  }

  const { data, error } = await supabase
    .from('enquiries')
    .insert([{ name, phone, email: email || null, course, message: message || null }])
    .select();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ success: true, id: data[0].id });
});

// GET /api/enquiries — admin only, view submitted enquiries
router.get('/', requireAdmin, async (req, res) => {
  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

module.exports = router;
