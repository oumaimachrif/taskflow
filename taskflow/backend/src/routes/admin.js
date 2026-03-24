const express = require('express');
const router  = express.Router();
const authenticate = require('../middleware/auth');
const c = require('../controllers/adminController');

router.get('/users',       authenticate, c.listUsers);
router.put('/users/:id',   authenticate, c.updateUser);
router.delete('/users/:id',authenticate, c.deleteUser);
router.get('/logs',        authenticate, c.getLogs);

module.exports = router;
