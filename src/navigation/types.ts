// ナビゲーション型定義

export type RootStackParamList = {
  Main: undefined;
  Onboarding: undefined;
  DreamDetail: { dreamId: string };
};

export type MainTabParamList = {
  Home: undefined;
  DreamEntry: { dreamId?: string };
  MemoryPalace: undefined;
  Analytics: undefined;
  Settings: undefined;
};