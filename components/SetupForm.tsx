
import React, { useState } from 'react';
import { Discipline, TargetLanguage } from '../types';
import { DISCIPLINES, LANGUAGES, DISCIPLINE_ICONS } from '../constants';

interface SetupFormProps {
  onStart: (d: Discipline, l: TargetLanguage) => void;
  isLoading: boolean;
}

export const SetupForm: React.FC<SetupFormProps> = ({ onStart, isLoading }) => {
  const [discipline, setDiscipline] = useState<Discipline>('Science');
  const [language, setLanguage] = useState<TargetLanguage>('English');

  return (
    <div className="p-8 md:p-12 space-y-10">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 border-l-4 border-indigo-500 pl-4">Choose Your Subject</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {DISCIPLINES.map((d) => (
            <button
              key={d}
              onClick={() => setDiscipline(d)}
              className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                discipline === d 
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md' 
                : 'border-slate-100 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="text-3xl">{DISCIPLINE_ICONS[d]}</span>
              <span className="font-semibold">{d}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 border-l-4 border-emerald-500 pl-4">Select Target Language</h2>
        <div className="flex flex-wrap gap-3">
          {LANGUAGES.map((l) => (
            <button
              key={l}
              onClick={() => setLanguage(l)}
              className={`px-6 py-3 rounded-full border-2 transition-all font-medium ${
                language === l
                ? 'border-emerald-600 bg-emerald-50 text-emerald-700 shadow-sm'
                : 'border-slate-100 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => onStart(discipline, language)}
        disabled={isLoading}
        className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xl shadow-lg transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Preparing Your Session...' : 'Start Description Challenge'}
      </button>
    </div>
  );
};
