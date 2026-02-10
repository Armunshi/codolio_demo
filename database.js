const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Sheet Schema
const sheetSchema = new mongoose.Schema({
  sheetId: {
    type: String,
    required: true,
    unique: true,
    default: 'main-sheet'
  },
  sheet: {
    type: Object,
    required: true
  },
  topics: {
    type: Array,
    required: true,
    default: []
  },
  questions: {
    type: Array,
    default: []
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const Sheet = mongoose.model('Sheet', sheetSchema);

// Save sheet data
const saveSheet = async (data) => {
  try {
    const result = await Sheet.findOneAndUpdate(
      { sheetId: 'main-sheet' },
      { 
        sheet: data.sheet,
        topics: data.topics,
        questions: data.questions || [],
        updatedAt: new Date()
      },
      { upsert: true, returnDocument: 'after' }
    );
    return result;
  } catch (error) {
    console.error('Save error:', error);
    throw error;
  }
};

// Get sheet data
const getSheet = async () => {
  try {
    const sheet = await Sheet.findOne({ sheetId: 'main-sheet' });
    return sheet;
  } catch (error) {
    console.error('Get error:', error);
    throw error;
  }
};

// Initialize with default data from sheet.json
const initializeSheet = async (defaultData) => {
  try {
    const exists = await Sheet.findOne({ sheetId: 'main-sheet' });
    if (!exists) {
      console.log('📝 Initializing database with default data...');
      await saveSheet(defaultData);
      console.log('✅ Database initialized successfully');
    }
  } catch (error) {
    console.error('Initialization error:', error);
  }
};

module.exports = { connectDB, saveSheet, getSheet, initializeSheet };
