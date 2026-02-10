# Setup Instructions

## Quick Start

Follow these steps to get the application running on your local machine:

### 1. Prerequisites

Make sure you have installed:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

To check if you have Node.js installed:
```bash
node --version
npm --version
```

### 2. Install Dependencies

Navigate to the project directory and run:

```bash
npm install
```

This will install all required packages including:
- React and React DOM
- Zustand (state management)
- @hello-pangea/dnd (drag and drop)
- Tailwind CSS (styling)
- Lucide React (icons)

### 3. Run the Development Server

```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

If it doesn't open automatically, manually navigate to [http://localhost:3000](http://localhost:3000)

### 4. Build for Production (Optional)

To create an optimized production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## Troubleshooting

### Port 3000 is already in use

If you see an error about port 3000 being in use:
1. Kill the process using port 3000, or
2. The app will prompt you to use a different port - press 'Y' to accept

### Module not found errors

If you see module errors:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Tailwind styles not loading

If styles look broken:
1. Make sure `tailwind.config.js` exists
2. Make sure `postcss.config.js` exists
3. Restart the development server

## Project Structure Overview

```
question-sheet-app/
├── src/
│   ├── components/       # React components
│   ├── store/           # Zustand state management
│   ├── data/            # Initial data (sheet.json)
│   ├── App.js           # Main component
│   └── index.js         # Entry point
├── public/              # Static files
└── package.json         # Dependencies
```

## Next Steps

After setup is complete:
1. The app will load with initial data from `sheet.json`
2. Try adding a new topic
3. Add sub-topics and questions
4. Experiment with drag-and-drop reordering
5. Export your data to save it

## Additional Commands

```bash
# Run tests (if configured)
npm test

# Eject from Create React App (⚠️ irreversible)
npm run eject

# Format code (if Prettier is added)
npm run format
```

## Environment Variables

Currently, no environment variables are required. If you add API endpoints in the future, create a `.env` file:

```
REACT_APP_API_URL=your_api_url_here
```

## Deployment

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag the `build` folder to Netlify
3. Or connect your GitHub repo for automatic deployments

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/question-sheet-app",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Check the terminal for error messages
3. Ensure all dependencies are installed correctly
4. Try clearing the browser cache

## Development Tips

- Use React DevTools browser extension for debugging
- Check the Zustand store state using Redux DevTools
- Hot reloading is enabled - changes will reflect automatically
- Keep the console open to catch warnings and errors
