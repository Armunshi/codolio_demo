require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { connectDB, saveSheet, getSheet, initializeSheet } = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Connect to MongoDB
connectDB();

// Initialize database with sheet.json data on first run
const initDB = async () => {
  try {
    const filePath = path.join(__dirname, 'src', 'data', 'sheet.json');
    const defaultData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    await initializeSheet(defaultData);
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};

initDB();

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// Get sheet data
app.get('/api/sheet', async (req, res) => {
  try {
    const sheet = await getSheet();
    
    if (!sheet) {
      return res.status(404).json({ 
        success: false, 
        message: 'No sheet found' 
      });
    }
    
    res.json({
      success: true,
      data: {
        sheet: sheet.sheet,
        topics: sheet.topics,
        questions: sheet.questions
      }
    });
  } catch (error) {
    console.error('GET /api/sheet error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching sheet',
      error: error.message 
    });
  }
});

// Save sheet data
app.post('/api/sheet', async (req, res) => {
  try {
    const { sheet, topics, questions } = req.body;
    
    if (!topics) {
      return res.status(400).json({ 
        success: false, 
        message: 'Topics data is required' 
      });
    }
    
    await saveSheet({ sheet, topics, questions });
    
    res.json({ 
      success: true, 
      message: 'Sheet saved successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('POST /api/sheet error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error saving sheet',
      error: error.message 
    });
  }
});

// Update specific parts (optional - for optimization)
app.patch('/api/sheet/topics', async (req, res) => {
  try {
    const { topics } = req.body;
    const sheet = await getSheet();
    
    await saveSheet({
      sheet: sheet.sheet,
      topics: topics,
      questions: sheet.questions
    });
    
    res.json({ 
      success: true, 
      message: 'Topics updated successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating topics',
      error: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
