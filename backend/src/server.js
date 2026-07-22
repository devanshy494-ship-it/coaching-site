require('dotenv').config({ quiet: true });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const adminAuthRoutes = require('./routes/adminAuth');
const topperRoutes = require('./routes/toppers');
const facultyRoutes = require('./routes/faculty');
const bannerRoutes = require('./routes/banners');
const enquiryRoutes = require('./routes/enquiries');

const app = express();

// --- Security basics ---
app.use(helmet()); // sensible security headers (CSP, no-sniff, etc.)
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' })); // caps body size to reduce abuse surface

// --- Routes ---
app.use('/api/admin', adminAuthRoutes);
app.use('/api/toppers', topperRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/enquiries', enquiryRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Centralized error handler (e.g. multer file-type/size errors land here)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Something went wrong.' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
