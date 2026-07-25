const express = require('express');
const cors = require('cors');
require('dotenv').config();

const analyzeRoutes = require('./routes/analyzeRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'Node.js Express API Backend' });
});

// API Routes
app.use('/api', analyzeRoutes);

app.listen(PORT, () => {
  console.log(`Node.js Express Server running on http://localhost:${PORT}`);
});
