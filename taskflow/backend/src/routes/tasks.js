const express = require('express');
const router  = express.Router();
const authenticate = require('../middleware/auth');
const c = require('../controllers/taskController');

// IMPORTANT : /search doit être déclaré AVANT /:id pour ne pas être capturé par le param
router.get('/search', authenticate, c.searchTasks);
router.get('/',       authenticate, c.listTasks);
router.post('/',      authenticate, c.createTask);
router.get('/:id',    authenticate, c.getTask);
router.put('/:id',    authenticate, c.updateTask);
router.delete('/:id', authenticate, c.deleteTask);

module.exports = router;
