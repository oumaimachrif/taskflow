const express = require('express');
const router  = express.Router();
const authenticate = require('../middleware/auth');
const { downloadFile, uploadFile, listFiles, upload } = require('../controllers/fileController');

router.get('/',            authenticate, listFiles);
router.get('/:filename',   authenticate, downloadFile);
router.post('/upload',     authenticate, upload.single('file'), uploadFile);

module.exports = router;
