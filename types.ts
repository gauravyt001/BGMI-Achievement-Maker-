export interface BadgeData {
  playerName: string;
  teamName: string;
  achievement: string;
  matchName: string;
  date: string;
  templateId: string;
}

export interface TemplateConfig {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  icon: string; // Lucide icon name or distinct visual indicator
}

export enum AppState {
  INPUT = 'INPUT',
  PREVIEW = 'PREVIEW', // Showing base generated badge
  EDITING = 'EDITING', // Using AI
  RESULT = 'RESULT', // Final Result
}
