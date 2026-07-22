const express = require('express');
const multer = require('multer');
const supabase = require('../lib/supabase');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB — videos are bigger than photos
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Unsupported file type.'));
    }
    cb(null, true);
  },
});

async function uploadToStorage(file, folder) {
  const fileName = `${folder}/${Date.now()}-${file.originalname}`;
  const { error } = await supabase.storage
    .from('media')
    .upload(fileName, file.buffer, { contentType: file.mimetype });
  if (error) throw error;
  const { data } = supabase.storage.from('media').getPublicUrl(fileName);
  return data.publicUrl;
}

// GET /api/faculty — public
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('faculty').select('*').order('created_at');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /api/faculty — admin only, fields: photo, video (both optional files)
router.post(
  '/',
  requireAdmin,
  upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'video', maxCount: 1 }]),
  async (req, res) => {
    const { name, subject, experience } = req.body;
    if (!name || !subject) {
      return res.status(400).json({ error: 'name and subject are required.' });
    }

    try {
      const photoUrl = req.files?.photo?.[0]
        ? await uploadToStorage(req.files.photo[0], 'faculty/photos')
        : null;
      const videoUrl = req.files?.video?.[0]
        ? await uploadToStorage(req.files.video[0], 'faculty/videos')
        : null;

      const { data, error } = await supabase
        .from('faculty')
        .insert([{ name, subject, experience, photo_url: photoUrl, video_url: videoUrl }])
        .select();

      if (error) return res.status(500).json({ error: error.message });
      res.status(201).json(data[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// PUT /api/faculty/:id — admin only
router.put(
  '/:id',
  requireAdmin,
  upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'video', maxCount: 1 }]),
  async (req, res) => {
    const { id } = req.params;
    const { name, subject, experience } = req.body;
    const updates = { name, subject, experience };

    try {
      if (req.files?.photo?.[0]) {
        updates.photo_url = await uploadToStorage(req.files.photo[0], 'faculty/photos');
      }
      if (req.files?.video?.[0]) {
        updates.video_url = await uploadToStorage(req.files.video[0], 'faculty/videos');
      }

      const { data, error } = await supabase.from('faculty').update(updates).eq('id', id).select();
      if (error) return res.status(500).json({ error: error.message });
      res.json(data[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// DELETE /api/faculty/:id — admin only
router.delete('/:id', requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from('faculty').delete().eq('id', id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
});

module.exports = router;
