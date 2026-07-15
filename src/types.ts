export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  bullets?: string[];
  speakerNotes: string;
  transitionNote: string;
  audienceQuestion?: string;
}

export type ThemeMode = 'dark-cyber' | 'light-clean';
