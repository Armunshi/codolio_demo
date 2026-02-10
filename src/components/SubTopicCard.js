import React, { useState } from 'react';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import { ChevronDown, ChevronRight, Edit2, Trash2, Plus, GripVertical } from 'lucide-react';
import QuestionCard from './QuestionCard';
import EditModal from './EditModal';
import QuestionModal from './QuestionModal';
import useSheetStore from '../store/sheetStore';

const SubTopicCard = ({ subTopic, topicId, index }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  
  const { editSubTopic, deleteSubTopic, addQuestion } = useSheetStore();

  return (
    <Draggable draggableId={subTopic.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`bg-gray-750 rounded-lg overflow-hidden border border-gray-600 ${
            snapshot.isDragging ? 'shadow-lg opacity-90' : ''
          }`}
        >
          <div className="flex items-center justify-between p-3 bg-gray-700 hover:bg-gray-650 transition-colors">
            <div className="flex items-center gap-3 flex-1">
              <div {...provided.dragHandleProps} className="cursor-grab active:cursor-grabbing">
                <GripVertical size={18} className="text-gray-400" />
              </div>
              
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>
              
              <h4 className="text-md font-medium text-white">{subTopic.name}</h4>
              
              <span className="text-sm text-gray-400 ml-2">
                ({subTopic.questions.length} questions)
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAddQuestionModal(true)}
                className="px-2.5 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-md text-xs flex items-center gap-1 transition-colors"
              >
                <Plus size={14} />
                Add Question
              </button>
              
              <button
                onClick={() => setShowEditModal(true)}
                className="p-1.5 hover:bg-gray-600 rounded-md transition-colors"
              >
                <Edit2 size={14} className="text-gray-300" />
              </button>
              
              <button
                onClick={() => {
                  if (window.confirm(`Are you sure you want to delete "${subTopic.name}"?`)) {
                    deleteSubTopic(topicId, subTopic.id);
                  }
                }}
                className="p-1.5 hover:bg-red-500/20 rounded-md transition-colors"
              >
                <Trash2 size={14} className="text-red-400" />
              </button>
            </div>
          </div>
          
          {isExpanded && (
            <Droppable droppableId={`questions-${subTopic.id}`} type="question">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`p-3 space-y-2 ${
                    snapshot.isDraggingOver ? 'bg-gray-600/30' : ''
                  }`}
                >
                  {subTopic.questions.length === 0 ? (
                    <div className="text-center py-6 text-gray-400 text-sm">
                      No questions yet. Click "Add Question" to create one.
                    </div>
                  ) : (
                    subTopic.questions.map((question, index) => (
                      <QuestionCard
                        key={question.id}
                        question={question}
                        topicId={topicId}
                        subTopicId={subTopic.id}
                        index={index}
                      />
                    ))
                  )}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          )}
          
          {showEditModal && (
            <EditModal
              title="Edit Sub-topic"
              initialValue={subTopic.name}
              onSave={(newName) => {
                editSubTopic(topicId, subTopic.id, newName);
                setShowEditModal(false);
              }}
              onClose={() => setShowEditModal(false)}
            />
          )}
          
          {showAddQuestionModal && (
            <QuestionModal
              onSave={(questionData) => {
                addQuestion(topicId, subTopic.id, questionData);
                setShowAddQuestionModal(false);
              }}
              onClose={() => setShowAddQuestionModal(false)}
            />
          )}
        </div>
      )}
    </Draggable>
  );
};

export default SubTopicCard;
