# Question Sheet Manager

An interactive web application for managing hierarchical coding questions organized by topics and sub-topics. Built with React, Zustand for state management, and drag-and-drop functionality.

## Features

### ✨ Core Functionality
- **Add/Edit/Delete Topics** - Organize your questions into main topics
- **Add/Edit/Delete Sub-topics** - Break down topics into smaller sections
- **Add/Edit/Delete Questions** - Manage individual coding questions with metadata
- **Drag & Drop Reordering** - Intuitively reorganize topics, sub-topics, and questions
- **Import/Export** - Save and load your question sheets as JSON files

### 📊 Question Metadata
Each question includes:
- Name
- Difficulty level (Easy, Medium, Hard)
- Platform (LeetCode, Codeforces, GeeksforGeeks, etc.)
- Problem URL
- Tutorial/Resource URL
- Topic tags
- **Popular Sheets** - Shows which other sheets contain this question

### 🎨 UI Features
- Clean, dark-themed interface inspired by Codolio
- Collapsible sections for better organization
- Visual difficulty indicators with color coding
- Statistics dashboard showing question counts by difficulty
- Responsive design for different screen sizes
- **Cross-sheet references** - See where else questions appear

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Usage

### Adding Content

1. **Add a Topic**
   - Click the "Add Topic" button in the header
   - Enter the topic name
   - Click "Save"

2. **Add a Sub-topic**
   - Click "Add Sub-topic" on any topic card
   - Enter the sub-topic name
   - Click "Save"

3. **Add a Question**
   - Click "Add Question" on any sub-topic
   - Fill in the question details:
     - Question name (required)
     - Difficulty level
     - Platform
     - Problem URL
     - Tutorial URL
     - Topic tags (comma-separated)
   - Click "Add Question"

### Editing Content

- Click the pencil (✏️) icon next to any topic, sub-topic, or question to edit
- Make your changes and click "Save"

### Deleting Content

- Click the trash (🗑️) icon next to any item
- Confirm the deletion

### Reordering

- Click and drag the grip handle (☰) on any item
- Drop it in the desired position
- Changes are saved automatically

### Import/Export

**Export:**
- Click "Export" in the header
- A JSON file will be downloaded with all your data

**Import:**
- Click "Import" in the header
- Select a valid JSON file
- Your data will be loaded

## Project Structure

```
question-sheet-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── EditModal.js          # Simple text edit modal
│   │   ├── Header.js              # App header with actions
│   │   ├── QuestionCard.js        # Individual question display
│   │   ├── QuestionModal.js       # Question add/edit form
│   │   ├── Statistics.js          # Stats dashboard
│   │   ├── SubTopicCard.js        # Sub-topic container
│   │   └── TopicCard.js           # Topic container
│   ├── store/
│   │   └── sheetStore.js          # Zustand state management
│   ├── data/
│   │   └── sheet.json             # Initial data
│   ├── App.js                     # Main app component
│   ├── index.js                   # Entry point
│   └── index.css                  # Global styles
├── package.json
├── tailwind.config.js
└── README.md
```

## Technologies Used

- **React 18** - UI framework
- **Zustand** - State management
- **@hello-pangea/dnd** - Drag and drop functionality (fork of react-beautiful-dnd)
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Data Structure

### Topic
```javascript
{
  id: string,
  name: string,
  subTopics: SubTopic[],
  order: number
}
```

### Sub-topic
```javascript
{
  id: string,
  name: string,
  questions: Question[],
  order: number
}
```

### Question
```javascript
{
  id: string,
  name: string,
  difficulty: 'Easy' | 'Medium' | 'Hard',
  platform: string,
  url: string,
  resource: string,
  topics: string[],
  order: number
}
```

## Bonus Features Implemented

1. **Statistics Dashboard** - Visual overview of your question sheet with counts by difficulty
2. **Collapsible Sections** - Expand/collapse topics and sub-topics for better navigation
3. **External Links** - Quick access to problem URLs and tutorial videos
4. **Visual Indicators** - Color-coded difficulty levels and topic tags
5. **Search-friendly Structure** - Organized hierarchy makes finding questions easy

## Future Enhancements

Potential improvements:
- Search and filter functionality
- Progress tracking (mark questions as solved)
- Notes and solution storage
- Multiple sheet management
- User authentication
- Cloud sync
- Dark/light theme toggle
- Keyboard shortcuts

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!
