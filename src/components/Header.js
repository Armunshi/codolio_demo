import React from 'react';
import { Plus, Download, Upload } from 'lucide-react';

const Header = ({ sheet, onAddTopic, onExport, onImport }) => {
  const handleFileImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          onImport(data);
        } catch (error) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="bg-gray-800 border-b border-gray-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <img src='/codolio.svg' alt="Codolio"/>
              {/* <span className="text-white font-bold text-xl">🦉</span> */}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                {sheet?.name || 'Question Sheet Manager'}
              </h1>
              {sheet?.description && (
                <p className="text-sm text-gray-400 mt-1 max-w-3xl">
                  {sheet.description}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <label className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md cursor-pointer flex items-center gap-2 transition-colors">
              <Upload size={18} />
              Import
              <input
                type="file"
                accept=".json"
                onChange={handleFileImport}
                className="hidden"
              />
            </label>
            
            <button
              onClick={onExport}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md flex items-center gap-2 transition-colors"
            >
              <Download size={18} />
              Export
            </button>
            
            <button
              onClick={onAddTopic}
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md flex items-center gap-2 transition-colors"
            >
              <Plus size={18} />
              Add Topic
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
