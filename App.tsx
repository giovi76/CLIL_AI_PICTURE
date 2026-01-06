
import React, { useState, useCallback } from 'react';
import { AppState, Discipline, TargetLanguage, FeedbackData } from './types';
import { GeminiService } from './services/geminiService';
import { DISCIPLINES, LANGUAGES, DISCIPLINE_ICONS } from './constants';
import { Header } from './components/Header';
import { SetupForm } from './components/SetupForm';
import { ImageDisplay } from './components/ImageDisplay';
import { DescriptionForm } from './components/DescriptionForm';
import { FeedbackDisplay } from './components/FeedbackDisplay';
import { ReportView } from './components/ReportView';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    discipline: 'Science',
    language: 'English',
    step: 'setup',
    imagePrompt: '',
    imageUrl: '',
    userDescription: '',
    feedback: null,
    studentName: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleStart = async (discipline: Discipline, language: TargetLanguage) => {
    setIsLoading(true);
    setState(prev => ({ ...prev, discipline, language, step: 'generating' }));
    
    try {
      const prompt = await GeminiService.generateImagePrompt(discipline);
      const imageUrl = await GeminiService.generateImage(prompt);
      setState(prev => ({ ...prev, imagePrompt: prompt, imageUrl, step: 'describing' }));
    } catch (error) {
      console.error(error);
      alert("Error generating content. Please try again.");
      setState(prev => ({ ...prev, step: 'setup' }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitDescription = async (description: string) => {
    setIsLoading(true);
    try {
      const feedback = await GeminiService.evaluateDescription(
        state.imagePrompt,
        description,
        state.language,
        state.discipline
      );
      setState(prev => ({ ...prev, userDescription: description, feedback, step: 'feedback' }));
    } catch (error) {
      console.error(error);
      alert("Error getting feedback. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoToReport = () => {
    setState(prev => ({ ...prev, step: 'report' }));
  };

  const handleRestart = () => {
    setState({
      discipline: 'Science',
      language: 'English',
      step: 'setup',
      imagePrompt: '',
      imageUrl: '',
      userDescription: '',
      feedback: null,
      studentName: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Header />
      
      <main className="mt-8 bg-white shadow-xl rounded-2xl overflow-hidden">
        {state.step === 'setup' && (
          <SetupForm onStart={handleStart} isLoading={isLoading} />
        )}

        {state.step === 'generating' && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mb-4"></div>
            <p className="text-xl font-medium text-slate-600">Generating your {state.discipline} challenge...</p>
            <p className="text-sm text-slate-400 mt-2">Preparing scientific accuracy and high-quality visuals</p>
          </div>
        )}

        {state.step === 'describing' && (
          <div className="p-6 md:p-10 space-y-8">
            <ImageDisplay imageUrl={state.imageUrl} discipline={state.discipline} />
            <DescriptionForm 
              language={state.language} 
              onSubmit={handleSubmitDescription} 
              isLoading={isLoading} 
            />
          </div>
        )}

        {state.step === 'feedback' && (
          <div className="p-6 md:p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ImageDisplay imageUrl={state.imageUrl} discipline={state.discipline} small />
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-800">Your Description:</h3>
                <p className="p-4 bg-slate-50 border rounded-lg italic text-slate-700">
                  {state.userDescription || <span className="text-slate-400">No description provided yet.</span>}
                </p>
              </div>
            </div>
            {state.feedback && (
              <FeedbackDisplay 
                feedback={state.feedback} 
                onContinue={handleGoToReport}
                onTryAgain={() => setState(prev => ({ ...prev, step: 'describing' }))}
              />
            )}
          </div>
        )}

        {state.step === 'report' && (
          <ReportView 
            state={state} 
            onRestart={handleRestart}
            onUpdateName={(name) => setState(prev => ({ ...prev, studentName: name }))}
          />
        )}
      </main>
    </div>
  );
};

export default App;
