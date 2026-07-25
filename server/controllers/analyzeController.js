const axios = require('axios');
const { extractTextFromFile } = require('../parsers/fileParser');

const PYTHON_SERVICE_URL = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';

/**
 * Controller to extract plain text from uploaded file buffer.
 */
async function parseFile(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }
    const text = await extractTextFromFile(req.file.buffer, req.file.originalname);
    return res.json({ text, filename: req.file.originalname });
  } catch (error) {
    console.error('File parsing error:', error);
    return res.status(500).json({ error: error.message });
  }
}

/**
 * Controller to send raw conversation text to Python FastAPI multi-agent AI service.
 */
async function analyzeConversation(req, res) {
  try {
    const { conversation } = req.body;

    if (!conversation || !conversation.trim()) {
      return res.status(400).json({ error: 'Conversation text is required.' });
    }

    console.log(`Forwarding conversation (${conversation.length} chars) to Python AI service at ${PYTHON_SERVICE_URL}/analyze...`);

    const response = await axios.post(`${PYTHON_SERVICE_URL}/analyze`, {
      conversation: conversation
    }, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 120000 // 2 minute timeout for multi-agent pipeline
    });

    return res.json(response.data);
  } catch (error) {
    console.error('Error forwarding request to Python AI service:', error.message);
    if (error.response) {
      return res.status(error.response.status).json({
        error: 'Python AI Service Error',
        details: error.response.data
      });
    }
    return res.status(500).json({
      error: 'Failed to communicate with Python AI Service',
      message: error.message
    });
  }
}

module.exports = { parseFile, analyzeConversation };
