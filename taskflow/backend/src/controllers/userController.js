const db = require('../config/db');

// GET /api/users/me
async function getMe(req, res) {
  try {
    const result = await db.query(
      'SELECT id, email, name, role FROM users WHERE id=$1',
      [req.user.id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'User not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// PUT /api/users/me
async function updateMe(req, res) {
  const { name, email, role } = req.body;
  try {
    await db.query(
      'UPDATE users SET name=$1, email=$2, role=$3 WHERE id=$4',
      [name, email, role, req.user.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getMe, updateMe };
