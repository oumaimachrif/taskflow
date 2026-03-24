const db = require('../config/db');

// GET /api/admin/users
async function listUsers(req, res) {
  try {
    const result = await db.query(
      'SELECT id, email, name, role FROM users ORDER BY id'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// PUT /api/admin/users/:id
async function updateUser(req, res) {
  const { name, email, role } = req.body;
  try {
    await db.query(
      'UPDATE users SET name=$1, email=$2, role=$3 WHERE id=$4',
      [name, email, role, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// DELETE /api/admin/users/:id
async function deleteUser(req, res) {
  try {
    await db.query('DELETE FROM users WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/admin/logs
async function getLogs(req, res) {
  try {
    const result = await db.query('SELECT * FROM logs ORDER BY created_at DESC LIMIT 200');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { listUsers, updateUser, deleteUser, getLogs };
