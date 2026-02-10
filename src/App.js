import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import useSheetStore from './store/sheetStore';
import Header from './components/Header';
import Statistics from './components/Statistics';
import TopicCard from './components/TopicCard';
import EditModal from './components/EditModal';
import sheetData from './data/sheet.json';

function App() {
  const {
    sheet,
    topics,
    initializeData,
    addTopic,
    editTopic,
    deleteTopic,
    addSubTopic,
    reorderTopics,
    reorderSubTopics,
    reorderQuestions
  } = useSheetStore();

  const [showAddTopicModal, setShowAddTopicModal] = useState(false);

  useEffect(() => {
    // Initialize with the imported sheet data
    initializeData(sheetData);
  }, [initializeData]);

  const handleDragEnd = (result) => {
    const { source, destination, type } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    if (type === 'topic') {
      reorderTopics(source.index, destination.index);
    } else if (type === 'subtopic') {
      const topicId = source.droppableId.replace('subtopics-', '');
      reorderSubTopics(topicId, source.index, destination.index);
    } else if (type === 'question') {
      const subTopicId = source.droppableId.replace('questions-', '');
      // Find the topic that contains this subtopic
      const topic = topics.find(t =>
        t.subTopics.some(st => st.id === subTopicId)
      );
      if (topic) {
        reorderQuestions(topic.id, subTopicId, source.index, destination.index);
      }
    }
  };

  const handleExport = () => {
    const exportData = {
      sheet,
      topics,
      exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `question-sheet-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (data) => {
    if (data.data) {
      initializeData(data);
    } else if (data.topics) {
      // If it's an exported file with our structure
      initializeData({ data: { sheet: data.sheet, questions: [] } });
      // Would need additional logic to properly import exported structure
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header
        sheet={sheet}
        onAddTopic={() => setShowAddTopicModal(true)}
        onExport={handleExport}
        onImport={handleImport}
      />
      
      <Statistics topics={topics} />
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="topics" type="topic">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`space-y-4 ${snapshot.isDraggingOver ? 'opacity-80' : ''}`}
              >
                {topics.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="text-6xl mb-4">📚</div>
                    <h2 className="text-2xl font-bold text-white mb-2">No Topics Yet</h2>
                    <p className="text-gray-400 mb-6">
                      Get started by adding your first topic
                    </p>
                    <button
                      onClick={() => setShowAddTopicModal(true)}
                      className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
                    >
                      Add Your First Topic
                    </button>
                  </div>
                ) : (
                  topics.map((topic, index) => (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      index={index}
                      onAddSubTopic={addSubTopic}
                      onEditTopic={editTopic}
                      onDeleteTopic={deleteTopic}
                    />
                  ))
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
      
      {showAddTopicModal && (
        <EditModal
          title="Add Topic"
          initialValue=""
          onSave={(name) => {
            addTopic(name);
            setShowAddTopicModal(false);
          }}
          onClose={() => setShowAddTopicModal(false)}
        />
      )}
    </div>
  );
}

export default App;
