const path  = require('path');
const db    = require('../config/db');
const multer = require('multer');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../../uploads'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + file.originalname;
    cb(null, unique);
  }
});
const upload = multer({ storage });

// GET /api/files/:filename
async function downloadFile(req, res) {
  const filename = req.params.filename;
  //      Ex: GET /api/files/../../backend/src/config/auth.js
  const filePath = path.join(__dirname, '../../uploads', filename);
  res.download(filePath, (err) => {
    if (err && !res.headersSent) {
      res.status(404).json({ error: 'File not found' });
    }
  });
}

// POST /api/files/upload
async function uploadFile(req, res) {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  const { task_id } = req.body;
  try {
    await db.query(
      'INSERT INTO files (task_id, uploaded_by, filename, original_name) VALUES ($1,$2,$3,$4)',
      [task_id || null, req.user.id, req.file.filename, req.file.originalname]
    );
    res.status(201).json({ filename: req.file.filename, original: req.file.originalname });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/files?task_id=
async function listFiles(req, res) {
  const { task_id } = req.query;
  if (!task_id) return res.status(400).json({ error: 'task_id required' });
  try {
    const result = await db.query(
      'SELECT * FROM files WHERE task_id=$1', [task_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { downloadFile, uploadFile, listFiles, upload };
