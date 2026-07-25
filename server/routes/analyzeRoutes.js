const express = require('express');
const multer = require('multer');
const { parseFile, analyzeConversation } = require('../controllers/analyzeController');

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// File text extraction endpoint (populates frontend textarea)
router.post('/parse-file', upload.single('file'), parseFile);

// Primary Analysis endpoint (proxies plain conversation text to Python FastAPI)
router.post('/analyze', analyzeConversation);

module.exports = router;
