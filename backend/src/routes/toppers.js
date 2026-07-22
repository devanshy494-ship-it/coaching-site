const express = require('express');
const multer = require('multer');
const supabase = require('../lib/supabase');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Keep uploads in memory, validate type/size before touching storage.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Only JPEG, PNG, or WEBP images are allowed.'));
    }
    cb(null, true);
  },
});

// GET /api/toppers — public, anyone visiting the site can read this
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('toppers')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /api/toppers — admin only, creates a new topper entry with photo upload
router.post('/', requireAdmin, upload.single('photo'), async (req, res) => {
  const { name, examTag, course, result, category } = req.body;

  if (!name || !examTag || !result || !category) {
    return res.status(400).json({ error: 'name, examTag, result, and category are required.' });
  }

  let photoUrl = null;

  if (req.file) {
    const fileName = `toppers/${Date.now()}-${req.file.originalname}`;
    const { error: uploadError } = await supabase.storage
      .from('media')
      .upload(fileName, req.file.buffer, { contentType: req.file.mimetype });

    if (uploadError) return res.status(500).json({ error: uploadError.message });

    const { data: publicUrlData } = supabase.storage.from('media').getPublicUrl(fileName);
    photoUrl = publicUrlData.publicUrl;
  }

  const { data, error } = await supabase
    .from('toppers')
    .insert([{ name, exam_tag: examTag, course, result, category, photo_url: photoUrl }])
    .select();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
});

// PUT /api/toppers/:id — admin only, edit an existing topper (optionally replace photo)
router.put('/:id', requireAdmin, upload.single('photo'), async (req, res) => {
  const { id } = req.params;
  const { name, examTag, course, result, category } = req.body;
  const updates = { name, exam_tag: examTag, course, result, category };

  if (req.file) {
    const fileName = `toppers/${Date.now()}-${req.file.originalname}`;
    const { error: uploadError } = await supabase.storage
      .from('media')
      .upload(fileName, req.file.buffer, { contentType: req.file.mimetype });

    if (uploadError) return res.status(500).json({ error: uploadError.message });

    const { data: publicUrlData } = supabase.storage.from('media').getPublicUrl(fileName);
    updates.photo_url = publicUrlData.publicUrl;
  }

  const { data, error } = await supabase.from('toppers').update(updates).eq('id', id).select();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data[0]);
});

// DELETE /api/toppers/:id — admin only
router.delete('/:id', requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from('toppers').delete().eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
});

module.exports = router;
