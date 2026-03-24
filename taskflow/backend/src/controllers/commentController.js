const db = require('../config/db');

// POST /api/comments
async function addComment(req, res) {
  const { task_id, content } = req.body;
  if (!task_id || !content) {
    return res.status(400).json({ error: 'task_id and content required' });
  }
  try {
    const result = await db.query(
      'INSERT INTO comments (task_id, user_id, content) VALUES ($1,$2,$3) RETURNING *',
      [task_id, req.user.id, content]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/comments?task_id=
async function listComments(req, res) {
  const { task_id } = req.query;
  if (!task_id) return res.status(400).json({ error: 'task_id required' });
  try {
    const result = await db.query(
      `SELECT c.*, u.name as author_name
       FROM comments c
       JOIN users u ON u.id = c.user_id
       WHERE c.task_id=$1
       ORDER BY c.created_at`,
      [task_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { addComment, listComments };
