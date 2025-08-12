// 型定義の統合エクスポート

export * from './dream';
export * from './orb';

// ナビゲーション用の型
export type RootStackParamList = {
  Home: undefined;
  DreamEntry: { dreamId?: string };
  MemoryPalace: undefined;
  Analytics: undefined;
  Journey: undefined;
  Settings: undefined;
  Onboarding: undefined;
  DreamDetail: { dreamId: string };
};

// アプリ全体の設定型
export interface AppConfig {
  theme: 'light' | 'dark' | 'auto';
  notifications: {
    enabled: boolean;
    reminderTime: string; // HH:MM形式
    frequency: 'daily' | 'weekly' | 'never';
  };
  display: {
    animationsEnabled: boolean;
    particleEffects: boolean;
    soundEnabled: boolean;
  };
  privacy: {
    analyticsEnabled: boolean;
    cloudSyncEnabled: boolean;
  };
}

// ユーザー統計の型
export interface UserStats {
  totalDreams: number;
  currentStreak: number;
  longestStreak: number;
  level: number;
  experience: number;
  badges: Badge[];
  achievements: Achievement[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  reward: string;
  unlockedAt?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}