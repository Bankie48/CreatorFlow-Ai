
export interface Script {
  id: string;
  title: string;
  content: string;
  platform: 'TikTok' | 'Instagram' | 'YouTube';
  lastEdited: string;
  synced: boolean;
}

export interface Trend {
  id: string;
  title: string;
  category: string;
  views: string;
  growth: string;
  type: 'Audio' | 'Topic';
}

export enum VoiceTone {
  Professional = 'Professional',
  Casual = 'Casual',
  Energetic = 'Energetic'
}

export interface UserStats {
  streak: number;
  dailyGoalTasks: number;
  dailyGoalTotal: number;
}

export interface Session {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface UserCredits {
  remaining: number;
  total: number;
  lastReset: string;
}
