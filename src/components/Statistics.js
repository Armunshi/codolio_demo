import React from 'react';

const Statistics = ({ topics }) => {
  const totalSubTopics = topics.reduce((sum, topic) => sum + topic.subTopics.length, 0);
  const totalQuestions = topics.reduce(
    (sum, topic) =>
      sum +
      topic.subTopics.reduce((subSum, subTopic) => subSum + subTopic.questions.length, 0),
    0
  );

  const difficultyCount = topics.reduce(
    (acc, topic) => {
      topic.subTopics.forEach((subTopic) => {
        subTopic.questions.forEach((question) => {
          const diff = question.difficulty?.toLowerCase() || 'medium';
          acc[diff] = (acc[diff] || 0) + 1;
        });
      });
      return acc;
    },
    { easy: 0, medium: 0, hard: 0 }
  );

  return (
    <div className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-gray-750 rounded-lg p-4 border border-gray-700">
            <div className="text-2xl font-bold text-white">{topics.length}</div>
            <div className="text-sm text-gray-400 mt-1">Topics</div>
          </div>
          
          <div className="bg-gray-750 rounded-lg p-4 border border-gray-700">
            <div className="text-2xl font-bold text-white">{totalSubTopics}</div>
            <div className="text-sm text-gray-400 mt-1">Sub-topics</div>
          </div>
          
          <div className="bg-gray-750 rounded-lg p-4 border border-gray-700">
            <div className="text-2xl font-bold text-white">{totalQuestions}</div>
            <div className="text-sm text-gray-400 mt-1">Questions</div>
          </div>
          
          <div className="bg-gray-750 rounded-lg p-4 border border-gray-700">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-green-400">{difficultyCount.easy}</span>
              <span className="text-sm text-gray-400">Easy</span>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-lg font-semibold text-yellow-400">{difficultyCount.medium}</span>
              <span className="text-xs text-gray-400">Medium</span>
            </div>
          </div>
          
          <div className="bg-gray-750 rounded-lg p-4 border border-gray-700">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-red-400">{difficultyCount.hard}</span>
              <span className="text-sm text-gray-400">Hard</span>
            </div>
            <div className="mt-2">
              <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 h-full transition-all"
                  style={{
                    width: `${totalQuestions > 0 ? (totalQuestions / (totalQuestions + 100)) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
