const db = require('../config/db');

// GET /api/tasks/search?q=
async function searchTasks(req, res) {
  const q = req.query.q || '';
  try {
    const result = await db.query(
      `SELECT * FROM tasks WHERE title LIKE '%${q}%' OR description LIKE '%${q}%'`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/tasks/:id
async function getTask(req, res) {
  try {
    const result = await db.query('SELECT * FROM tasks WHERE id=$1', [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// POST /api/tasks
async function createTask(req, res) {
  const { title, description, status, project_id, assigned_to } = req.body;
  if (!title || !project_id) {
    return res.status(400).json({ error: 'Title and project_id required' });
  }
  try {
    const result = await db.query(
      `INSERT INTO tasks (title, description, status, project_id, assigned_to, created_by)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [title, description || '', status || 'todo', project_id, assigned_to || null, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// PUT /api/tasks/:id
async function updateTask(req, res) {
  const { title, description, status } = req.body;
  try {
    await db.query(
      'UPDATE tasks SET title=$1, description=$2, status=$3 WHERE id=$4',
      [title, description, status, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// DELETE /api/tasks/:id
async function deleteTask(req, res) {
  try {
    await db.query('DELETE FROM comments WHERE task_id=$1', [req.params.id]);
    await db.query('DELETE FROM tasks WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/tasks?project_id=
async function listTasks(req, res) {
  const { project_id } = req.query;
  try {
    const result = project_id
      ? await db.query('SELECT * FROM tasks WHERE project_id=$1 ORDER BY id', [project_id])
      : await db.query('SELECT * FROM tasks ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { searchTasks, getTask, createTask, updateTask, deleteTask, listTasks };
