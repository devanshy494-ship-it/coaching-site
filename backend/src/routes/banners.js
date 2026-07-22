const express = require('express');
const supabase = require('../lib/supabase');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// GET /api/banners — public
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('banners').select('*').order('sort_order');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /api/banners — admin only
router.post('/', requireAdmin, async (req, res) => {
  const { heading, subheading, ctaLabel, sortOrder } = req.body;
  const { data, error } = await supabase
    .from('banners')
    .insert([{ heading, subheading, cta_label: ctaLabel, sort_order: sortOrder || 0 }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
});

// PUT /api/banners/:id — admin only
router.put('/:id', requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { heading, subheading, ctaLabel, sortOrder } = req.body;
  const { data, error } = await supabase
    .from('banners')
    .update({ heading, subheading, cta_label: ctaLabel, sort_order: sortOrder })
    .eq('id', id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data[0]);
});

// DELETE /api/banners/:id — admin only
router.delete('/:id', requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from('banners').delete().eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
});

module.exports = router;
