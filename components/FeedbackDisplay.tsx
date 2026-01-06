
import React from 'react';
import { FeedbackData } from '../types';

interface FeedbackDisplayProps {
  feedback: FeedbackData;
  onContinue: () => void;
  onTryAgain: () => void;
}

export const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedback, onContinue, onTryAgain }) => {
  const isPoorInput = feedback.score < 3;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-200">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
          feedback.score >= 7 ? 'bg-emerald-100 text-emerald-700' : 
          feedback.score >= 4 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
        }`}>
          {feedback.score}/10
        </div>
        <div>
          <h4 className="text-xl font-bold text-slate-800">Teacher's Evaluation</h4>
          <p className="text-slate-600">{feedback.generalFeedback}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {feedback.corrections.length > 0 && (
          <div className="space-y-3">
            <h5 className="font-bold text-rose-600 flex items-center gap-2">
              <span>✍️</span> Language Corrections
            </h5>
            <ul className="space-y-2">
              {feedback.corrections.map((c, i) => (
                <li key={i} className="p-3 bg-rose-50 text-rose-800 rounded-lg text-sm border border-rose-100">{c}</li>
              ))}
            </ul>
          </div>
        )}

        {feedback.vocabularySuggestions.length > 0 && (
          <div className="space-y-3">
            <h5 className="font-bold text-indigo-600 flex items-center gap-2">
              <span>📚</span> Vocabulary Boosters
            </h5>
            <ul className="space-y-2">
              {feedback.vocabularySuggestions.map((v, i) => (
                <li key={i} className="p-3 bg-indigo-50 text-indigo-800 rounded-lg text-sm border border-indigo-100">{v}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {feedback.guidanceQuestions.length > 0 && (
        <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl space-y-3">
          <h5 className="font-bold text-amber-800 flex items-center gap-2">
            <span>🤔</span> Guiding Questions to Help You
          </h5>
          <ul className="list-disc list-inside space-y-2 text-amber-900">
            {feedback.guidanceQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
        <button
          onClick={onTryAgain}
          className="flex-1 py-4 border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 rounded-xl font-bold transition-all"
        >
          {isPoorInput ? 'Try Describing Now' : 'Edit My Description'}
        </button>
        <button
          onClick={onContinue}
          className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg transition-all"
        >
          View Final Report
        </button>
      </div>
    </div>
  );
};
