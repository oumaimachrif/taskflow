const express = require('express');
const router  = express.Router();
const authenticate = require('../middleware/auth');
const c = require('../controllers/commentController');

router.get('/',  authenticate, c.listComments);
router.post('/', authenticate, c.addComment);

module.exports = router;
