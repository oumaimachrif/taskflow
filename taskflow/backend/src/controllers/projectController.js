const db = require('../config/db');

// GET /api/projects
async function listProjects(req, res) {
  try {
    const result = await db.query(
      `SELECT p.* FROM projects p
       LEFT JOIN project_members pm ON pm.project_id = p.id
       WHERE p.owner_id=$1 OR pm.user_id=$1
       GROUP BY p.id
       ORDER BY p.id`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/projects/:id
async function getProject(req, res) {
  try {
    const result = await db.query('SELECT * FROM projects WHERE id=$1', [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// POST /api/projects
async function createProject(req, res) {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  try {
    const result = await db.query(
      'INSERT INTO projects (name, description, owner_id) VALUES ($1,$2,$3) RETURNING *',
      [name, description || '', req.user.id]
    );
    await db.query(
      'INSERT INTO project_members (project_id, user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
      [result.rows[0].id, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// PUT /api/projects/:id
async function updateProject(req, res) {
  const { name, description } = req.body;
  try {
    await db.query(
      'UPDATE projects SET name=$1, description=$2 WHERE id=$3',
      [name, description, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// DELETE /api/projects/:id
async function deleteProject(req, res) {
  try {
    await db.query('DELETE FROM project_members WHERE project_id=$1', [req.params.id]);
    await db.query('DELETE FROM projects WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { listProjects, getProject, createProject, updateProject, deleteProject };
