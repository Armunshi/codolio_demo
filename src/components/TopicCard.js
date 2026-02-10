import React, { useState } from 'react';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import { ChevronDown, ChevronRight, Edit2, Trash2, Plus, GripVertical } from 'lucide-react';
import SubTopicCard from './SubTopicCard';
import EditModal from './EditModal';

const TopicCard = ({ topic, index, onAddSubTopic, onEditTopic, onDeleteTopic }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddSubTopicModal, setShowAddSubTopicModal] = useState(false);

  return (
    <Draggable draggableId={topic.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`mb-4 bg-gray-800 rounded-lg overflow-hidden border border-gray-700 ${
            snapshot.isDragging ? 'shadow-xl opacity-90' : ''
          }`}
        >
          <div className="flex items-center justify-between p-4 bg-gray-750 hover:bg-gray-700 transition-colors">
            <div className="flex items-center gap-3 flex-1">
              <div {...provided.dragHandleProps} className="cursor-grab active:cursor-grabbing">
                <GripVertical size={20} className="text-gray-400" />
              </div>
              
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
              </button>
              
              <h3 className="text-lg font-semibold text-white">{topic.name}</h3>
              
              <span className="text-sm text-gray-400 ml-2">
                ({topic.subTopics.length} sub-topics)
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAddSubTopicModal(true)}
                className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-md text-sm flex items-center gap-1 transition-colors"
              >
                <Plus size={16} />
                Add Sub-topic
              </button>
              
              <button
                onClick={() => setShowEditModal(true)}
                className="p-2 hover:bg-gray-600 rounded-md transition-colors"
              >
                <Edit2 size={16} className="text-gray-300" />
              </button>
              
              <button
                onClick={() => {
                  if (window.confirm(`Are you sure you want to delete "${topic.name}"?`)) {
                    onDeleteTopic(topic.id);
                  }
                }}
                className="p-2 hover:bg-red-500/20 rounded-md transition-colors"
              >
                <Trash2 size={16} className="text-red-400" />
              </button>
            </div>
          </div>
          
          {isExpanded && (
            <Droppable droppableId={`subtopics-${topic.id}`} type="subtopic">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`p-4 space-y-3 ${
                    snapshot.isDraggingOver ? 'bg-gray-700/50' : ''
                  }`}
                >
                  {topic.subTopics.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      No sub-topics yet. Click "Add Sub-topic" to create one.
                    </div>
                  ) : (
                    topic.subTopics.map((subTopic, index) => (
                      <SubTopicCard
                        key={subTopic.id}
                        subTopic={subTopic}
                        topicId={topic.id}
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
              title="Edit Topic"
              initialValue={topic.name}
              onSave={(newName) => {
                onEditTopic(topic.id, newName);
                setShowEditModal(false);
              }}
              onClose={() => setShowEditModal(false)}
            />
          )}
          
          {showAddSubTopicModal && (
            <EditModal
              title="Add Sub-topic"
              initialValue=""
              onSave={(name) => {
                onAddSubTopic(topic.id, name);
                setShowAddSubTopicModal(false);
              }}
              onClose={() => setShowAddSubTopicModal(false)}
            />
          )}
        </div>
      )}
    </Draggable>
  );
};

export default TopicCard;
