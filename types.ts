
export type Discipline = 'Science' | 'History' | 'Geography' | 'Art' | 'Literature' | 'Technology';
export type TargetLanguage = 'English' | 'Italian' | 'French' | 'Spanish' | 'German';

export interface AppState {
  discipline: Discipline;
  language: TargetLanguage;
  step: 'setup' | 'generating' | 'describing' | 'feedback' | 'report';
  imagePrompt: string;
  imageUrl: string;
  userDescription: string;
  feedback: FeedbackData | null;
  studentName: string;
}

export interface FeedbackData {
  corrections: string[];
  vocabularySuggestions: string[];
  guidanceQuestions: string[];
  score: number; // 1-10
  generalFeedback: string;
}
