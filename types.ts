export enum Language {
  English = 'English',
  Hindi = 'Hindi',
  Punjabi = 'Punjabi'
}

export type ViewState = 'dashboard' | 'readings' | 'saints' | 'hymns' | 'contact';

export interface DailyContent {
  date: string;
  liturgicalColor: string;
  readings: {
    firstReading: { reference: string; text: string };
    psalm: { reference: string; text: string };
    secondReading?: { reference: string; text: string };
    gospel: { reference: string; text: string };
  };
  saint: {
    name: string;
    bio: string;
    reflection: string;
  };
  dailyReflection: string;
}

export interface Hymn {
  id: string;
  title: string;
  category: string;
  lyrics?: string; // Loaded dynamically
}

export interface AiResponseError {
  error: string;
  message: string;
}