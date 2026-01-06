
import React, { useState } from 'react';
import { TargetLanguage } from '../types';

interface DescriptionFormProps {
  language: TargetLanguage;
  onSubmit: (description: string) => void;
  isLoading: boolean;
}

export const DescriptionForm: React.FC<DescriptionFormProps> = ({ language, onSubmit, isLoading }) => {
  const [text, setText] = useState('');

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-800">Your Description</h3>
        <span className="text-sm font-medium text-slate-500">Writing in: <span className="text-indigo-600">{language}</span></span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`Describe the image in detail using ${language}...`}
        className="w-full h-40 p-5 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-none text-lg text-slate-700"
      />
      <div className="flex gap-4">
        <button
          onClick={() => onSubmit(text)}
          disabled={isLoading}
          className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg transition-all disabled:opacity-50"
        >
          {isLoading ? 'Analyzing...' : 'Submit Description'}
        </button>
      </div>
      <p className="text-center text-sm text-slate-400">
        If you're stuck, just click submit and the AI will help you with guided questions.
      </p>
    </div>
  );
};
