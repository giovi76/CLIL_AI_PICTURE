
import { Discipline, TargetLanguage } from './types';

export const DISCIPLINES: Discipline[] = [
  'Science',
  'History',
  'Geography',
  'Art',
  'Literature',
  'Technology'
];

export const LANGUAGES: TargetLanguage[] = [
  'English',
  'Italian',
  'French',
  'Spanish',
  'German'
];

export const DISCIPLINE_ICONS: Record<Discipline, string> = {
  Science: '🔬',
  History: '🏺',
  Geography: '🗺️',
  Art: '🎨',
  Literature: '📖',
  Technology: '💻'
};
