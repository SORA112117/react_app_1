// 夢データの状態管理

import { create } from 'zustand';
import { Dream, DreamStatistics, EmotionType } from '../types/dream';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface DreamState {
  // 状態
  dreams: Dream[];
  isLoading: boolean;
  error: string | null;
  statistics: DreamStatistics;
  
  // アクション
  addDream: (dream: Omit<Dream, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateDream: (id: string, dream: Partial<Dream>) => Promise<void>;
  deleteDream: (id: string) => Promise<void>;
  loadDreams: () => Promise<void>;
  getDreamById: (id: string) => Dream | undefined;
  setError: (error: string | null) => void;
  updateStatistics: () => void;
}

const useDreamStore = create<DreamState>((set, get) => ({
  dreams: [],
  isLoading: false,
  error: null,
  statistics: {
    totalDreams: 0,
    emotionDistribution: {} as Record<EmotionType, number>,
    averageIntensity: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastDreamDate: null,
  },

  addDream: async (dreamData) => {
    try {
      set({ isLoading: true, error: null });
      
      const newDream: Dream = {
        ...dreamData,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      const updatedDreams = [...get().dreams, newDream];
      
      // AsyncStorageに保存
      await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));
      
      set({ dreams: updatedDreams, isLoading: false });
      get().updateStatistics();
    } catch (error) {
      set({ error: '夢の保存に失敗しました', isLoading: false });
    }
  },

  updateDream: async (id, dreamData) => {
    try {
      set({ isLoading: true, error: null });
      
      const updatedDreams = get().dreams.map(dream =>
        dream.id === id
          ? { ...dream, ...dreamData, updatedAt: new Date() }
          : dream
      );
      
      await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));
      
      set({ dreams: updatedDreams, isLoading: false });
      get().updateStatistics();
    } catch (error) {
      set({ error: '夢の更新に失敗しました', isLoading: false });
    }
  },

  deleteDream: async (id) => {
    try {
      set({ isLoading: true, error: null });
      
      const updatedDreams = get().dreams.filter(dream => dream.id !== id);
      
      await AsyncStorage.setItem('dreams', JSON.stringify(updatedDreams));
      
      set({ dreams: updatedDreams, isLoading: false });
      get().updateStatistics();
    } catch (error) {
      set({ error: '夢の削除に失敗しました', isLoading: false });
    }
  },

  loadDreams: async () => {
    try {
      set({ isLoading: true, error: null });
      
      const storedDreams = await AsyncStorage.getItem('dreams');
      const dreams = storedDreams ? JSON.parse(storedDreams) : [];
      
      // 日付文字列をDateオブジェクトに変換
      const parsedDreams = dreams.map((dream: any) => ({
        ...dream,
        date: new Date(dream.date),
        createdAt: new Date(dream.createdAt),
        updatedAt: new Date(dream.updatedAt),
      }));
      
      set({ dreams: parsedDreams, isLoading: false });
      get().updateStatistics();
    } catch (error) {
      set({ error: '夢の読み込みに失敗しました', isLoading: false });
    }
  },

  getDreamById: (id) => {
    return get().dreams.find(dream => dream.id === id);
  },

  setError: (error) => {
    set({ error });
  },

  updateStatistics: () => {
    const dreams = get().dreams;
    
    // 感情分布を計算
    const emotionDistribution = dreams.reduce((acc, dream) => {
      acc[dream.emotion] = (acc[dream.emotion] || 0) + 1;
      return acc;
    }, {} as Record<EmotionType, number>);
    
    // 平均印象度を計算
    const intensityMap = { low: 1, medium: 2, high: 3, extreme: 4 };
    const averageIntensity = dreams.length > 0
      ? dreams.reduce((sum, dream) => sum + intensityMap[dream.intensity], 0) / dreams.length
      : 0;
    
    // ストリーク計算（簡易版）
    const sortedDreams = [...dreams].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    const lastDreamDate = sortedDreams.length > 0 ? sortedDreams[0].date : null;
    
    set({
      statistics: {
        totalDreams: dreams.length,
        emotionDistribution,
        averageIntensity,
        currentStreak: 0, // TODO: 実装
        longestStreak: 0, // TODO: 実装
        lastDreamDate,
      },
    });
  },
}));

export default useDreamStore;