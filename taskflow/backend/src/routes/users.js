const express = require('express');
const router  = express.Router();
const authenticate = require('../middleware/auth');
const c = require('../controllers/userController');

router.get('/me',  authenticate, c.getMe);
router.put('/me',  authenticate, c.updateMe);

module.exports = router;
