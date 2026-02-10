import { create } from 'zustand';

const useSheetStore = create((set, get) => ({
  sheet: null,
  topics: [],
  questions: [],
  
  // Initialize data from sheet.json
  initializeData: (data) => {
    const { sheet, questions } = data.data;
    
    // Group questions by topic and subtopic
    const topicsMap = {};
    
    questions.forEach((q) => {
      const topicName = q.topic;
      const subTopicName = q.subTopic || q.title;
      
      if (!topicsMap[topicName]) {
        topicsMap[topicName] = {
          id: `topic-${Object.keys(topicsMap).length + 1}`,
          name: topicName,
          subTopics: {},
          order: Object.keys(topicsMap).length
        };
      }
      
      if (!topicsMap[topicName].subTopics[subTopicName]) {
        topicsMap[topicName].subTopics[subTopicName] = {
          id: `subtopic-${topicName}-${Object.keys(topicsMap[topicName].subTopics).length + 1}`,
          name: subTopicName,
          questions: [],
          order: Object.keys(topicsMap[topicName].subTopics).length
        };
      }
      
      topicsMap[topicName].subTopics[subTopicName].questions.push({
        id: q._id,
        name: q.questionId?.name || 'Unnamed Question',
        difficulty: q.questionId?.difficulty || 'Medium',
        platform: q.questionId?.platform || 'codolio',
        url: q.questionId?.problemUrl || '#',
        resource: q.resource || '',
        topics: q.questionId?.topics || [],
        popularSheets: q.popularSheets || [],
        order: topicsMap[topicName].subTopics[subTopicName].questions.length
      });
    });
    
    // Convert to array format
    const topicsArray = Object.values(topicsMap).map(topic => ({
      ...topic,
      subTopics: Object.values(topic.subTopics)
    }));
    
    set({ 
      sheet,
      topics: topicsArray,
      questions 
    });
  },
  
  // Add new topic
  addTopic: (topicName) => {
    const topics = get().topics;
    const newTopic = {
      id: `topic-${Date.now()}`,
      name: topicName,
      subTopics: [],
      order: topics.length
    };
    set({ topics: [...topics, newTopic] });
  },
  
  // Edit topic
  editTopic: (topicId, newName) => {
    const topics = get().topics.map(topic =>
      topic.id === topicId ? { ...topic, name: newName } : topic
    );
    set({ topics });
  },
  
  // Delete topic
  deleteTopic: (topicId) => {
    const topics = get().topics.filter(topic => topic.id !== topicId);
    set({ topics });
  },
  
  // Add subtopic
  addSubTopic: (topicId, subTopicName) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        const newSubTopic = {
          id: `subtopic-${Date.now()}`,
          name: subTopicName,
          questions: [],
          order: topic.subTopics.length
        };
        return {
          ...topic,
          subTopics: [...topic.subTopics, newSubTopic]
        };
      }
      return topic;
    });
    set({ topics });
  },
  
  // Edit subtopic
  editSubTopic: (topicId, subTopicId, newName) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          subTopics: topic.subTopics.map(subTopic =>
            subTopic.id === subTopicId ? { ...subTopic, name: newName } : subTopic
          )
        };
      }
      return topic;
    });
    set({ topics });
  },
  
  // Delete subtopic
  deleteSubTopic: (topicId, subTopicId) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          subTopics: topic.subTopics.filter(subTopic => subTopic.id !== subTopicId)
        };
      }
      return topic;
    });
    set({ topics });
  },
  
  // Add question
  addQuestion: (topicId, subTopicId, questionData) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          subTopics: topic.subTopics.map(subTopic => {
            if (subTopic.id === subTopicId) {
              const newQuestion = {
                id: `question-${Date.now()}`,
                ...questionData,
                order: subTopic.questions.length
              };
              return {
                ...subTopic,
                questions: [...subTopic.questions, newQuestion]
              };
            }
            return subTopic;
          })
        };
      }
      return topic;
    });
    set({ topics });
  },
  
  // Edit question
  editQuestion: (topicId, subTopicId, questionId, questionData) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          subTopics: topic.subTopics.map(subTopic => {
            if (subTopic.id === subTopicId) {
              return {
                ...subTopic,
                questions: subTopic.questions.map(question =>
                  question.id === questionId ? { ...question, ...questionData } : question
                )
              };
            }
            return subTopic;
          })
        };
      }
      return topic;
    });
    set({ topics });
  },
  
  // Delete question
  deleteQuestion: (topicId, subTopicId, questionId) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          subTopics: topic.subTopics.map(subTopic => {
            if (subTopic.id === subTopicId) {
              return {
                ...subTopic,
                questions: subTopic.questions.filter(question => question.id !== questionId)
              };
            }
            return subTopic;
          })
        };
      }
      return topic;
    });
    set({ topics });
  },
  
  // Reorder topics
  reorderTopics: (startIndex, endIndex) => {
    const topics = Array.from(get().topics);
    const [removed] = topics.splice(startIndex, 1);
    topics.splice(endIndex, 0, removed);
    
    const updatedTopics = topics.map((topic, index) => ({
      ...topic,
      order: index
    }));
    
    set({ topics: updatedTopics });
  },
  
  // Reorder subtopics
  reorderSubTopics: (topicId, startIndex, endIndex) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        const subTopics = Array.from(topic.subTopics);
        const [removed] = subTopics.splice(startIndex, 1);
        subTopics.splice(endIndex, 0, removed);
        
        const updatedSubTopics = subTopics.map((subTopic, index) => ({
          ...subTopic,
          order: index
        }));
        
        return { ...topic, subTopics: updatedSubTopics };
      }
      return topic;
    });
    set({ topics });
  },
  
  // Reorder questions
  reorderQuestions: (topicId, subTopicId, startIndex, endIndex) => {
    const topics = get().topics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          subTopics: topic.subTopics.map(subTopic => {
            if (subTopic.id === subTopicId) {
              const questions = Array.from(subTopic.questions);
              const [removed] = questions.splice(startIndex, 1);
              questions.splice(endIndex, 0, removed);
              
              const updatedQuestions = questions.map((question, index) => ({
                ...question,
                order: index
              }));
              
              return { ...subTopic, questions: updatedQuestions };
            }
            return subTopic;
          })
        };
      }
      return topic;
    });
    set({ topics });
  }
}));

export default useSheetStore;
