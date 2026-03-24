const express = require('express');
const router  = express.Router();
const authenticate = require('../middleware/auth');
const c = require('../controllers/projectController');

router.get('/',    authenticate, c.listProjects);
router.post('/',   authenticate, c.createProject);
router.get('/:id', authenticate, c.getProject);
router.put('/:id', authenticate, c.updateProject);
router.delete('/:id', authenticate, c.deleteProject);

module.exports = router;
