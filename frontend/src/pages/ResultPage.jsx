//ResultPage.jsx
import React, { useState } from 'react';

export default function ResultPage({ results, onRestart }) {
  if (!results) return <div>No results to show.</div>;

  const [showIncorrectOnly, setShowIncorrectOnly] = useState(false);
  const [expanded, setExpanded] = useState({}); // all collapsed by default

  const toggleExpand = (qid) => {
    setExpanded(prev => ({ ...prev, [qid]: !prev[qid] }));
  };

  // Filter questions based on checkbox
  const filteredQuestions = Object.entries(results.details).filter(
    ([qid, det]) => !showIncorrectOnly || !det.is_correct
  );

  // Recalculate score for filtered questions
  const displayedScore = filteredQuestions.reduce(
    (acc, [_, det]) => acc + (det.is_correct ? 1 : 0),
    0
  );

  return (
    <div className="w-full max-w-md bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">
        Your Score: {displayedScore} / {filteredQuestions.length}
      </h2>

      <div className="mb-4 flex items-center justify-between">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={showIncorrectOnly}
            onChange={() => setShowIncorrectOnly(prev => !prev)}
          />
          <span>Show only incorrect answers</span>
        </label>
        <button
          onClick={onRestart}
          className="px-3 py-2 bg-blue-600 text-white rounded"
        >
          Restart
        </button>
      </div>

      <div className="text-left">
        {filteredQuestions.map(([qid, det], idx) => (
          <div
            key={qid}
            className={`mb-3 p-3 border rounded cursor-pointer transition-all ${
              det.is_correct ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'
            }`}
            onClick={() => toggleExpand(qid)}
          >
            <div className="font-medium flex justify-between items-center">
              Question {idx + 1}
              <span>{expanded[qid] ? '▲' : '▼'}</span>
            </div>
            {expanded[qid] && (
              <div className="mt-2">
                <div>Your answer: <strong>{det.your_answer}</strong></div>
                <div>Correct answer: <strong>{det.correct_option}</strong></div>
                <div>{det.is_correct ? '✅ Correct' : '❌ Incorrect'}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
