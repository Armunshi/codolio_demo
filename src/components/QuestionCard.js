import React, { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Edit2, Trash2, GripVertical, ExternalLink, Youtube } from 'lucide-react';
import QuestionModal from './QuestionModal';
import useSheetStore from '../store/sheetStore';

const QuestionCard = ({ question, topicId, subTopicId, index }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const { editQuestion, deleteQuestion } = useSheetStore();

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'hard':
        return 'text-red-400 bg-red-500/10 border-red-500/20';
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <>
      <Draggable draggableId={question.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className={`bg-gray-700 rounded-lg p-3 border border-gray-600 hover:border-orange-500/50 transition-all ${
              snapshot.isDragging ? 'shadow-lg opacity-90 rotate-2' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <div {...provided.dragHandleProps} className="cursor-grab active:cursor-grabbing mt-1">
                <GripVertical size={16} className="text-gray-400" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h5 className="text-white font-medium text-sm flex-1">{question.name}</h5>
                  
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {question.url && question.url !== '#' && (
                      <a
                        href={question.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 hover:bg-gray-600 rounded-md transition-colors"
                        title="View Problem"
                      >
                        <ExternalLink size={14} className="text-blue-400" />
                      </a>
                    )}
                    
                    {question.resource && (
                      <a
                        href={question.resource}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 hover:bg-gray-600 rounded-md transition-colors"
                        title="Watch Tutorial"
                      >
                        <Youtube size={14} className="text-red-400" />
                      </a>
                    )}
                    
                    <button
                      onClick={() => setShowEditModal(true)}
                      className="p-1.5 hover:bg-gray-600 rounded-md transition-colors"
                    >
                      <Edit2 size={14} className="text-gray-300" />
                    </button>
                    
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete "${question.name}"?`)) {
                          deleteQuestion(topicId, subTopicId, question.id);
                        }
                      }}
                      className="p-1.5 hover:bg-red-500/20 rounded-md transition-colors"
                    >
                      <Trash2 size={14} className="text-red-400" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs px-2 py-1 rounded-md border ${getDifficultyColor(question.difficulty)}`}>
                    {question.difficulty || 'Medium'}
                  </span>
                  
                  {question.platform && (
                    <span className="text-xs px-2 py-1 rounded-md bg-gray-600/50 text-gray-300 border border-gray-500/30">
                      {question.platform}
                    </span>
                  )}
                  
                  {question.topics && question.topics.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap">
                      {question.topics.slice(0, 3).map((topic, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 rounded-md bg-orange-500/10 text-orange-300 border border-orange-500/20"
                        >
                          {topic}
                        </span>
                      ))}
                      {question.topics.length > 3 && (
                        <span className="text-xs text-gray-400">+{question.topics.length - 3}</span>
                      )}
                    </div>
                  )}
                </div>
                
                {/* Popular Sheets Section */}
                {question.popularSheets && question.popularSheets.length > 1 && (
                  <div className="mt-2 pt-2 border-t border-gray-600/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">Also appears in:</span>
                      <div className="flex items-center gap-1 flex-wrap">
                        {question.popularSheets
                          .filter(sheet => sheet.name !== 'Strivers A2Z DSA Sheet') // Filter out current sheet
                          .slice(0, 2)
                          .map((sheet, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20"
                              title={sheet.description || sheet.name}
                            >
                              {sheet.name}
                            </span>
                          ))}
                        {question.popularSheets.length > 3 && (
                          <span className="text-xs text-gray-400">
                            +{question.popularSheets.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </Draggable>
      
      {showEditModal && (
        <QuestionModal
          initialData={question}
          onSave={(questionData) => {
            editQuestion(topicId, subTopicId, question.id, questionData);
            setShowEditModal(false);
          }}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </>
  );
};

export default QuestionCard;
