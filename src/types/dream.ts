// 夢データの型定義

export interface Dream {
  id: string;
  title: string;
  content: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
  emotion: EmotionType;
  intensity: IntensityLevel; // 印象度
  tags: string[];
  color: string; // オーブの色
  position?: OrbPosition; // メモリーパレス内の位置
}

export type EmotionType = 
  | 'joy'        // 喜び
  | 'fear'       // 恐怖
  | 'love'       // 愛
  | 'sadness'    // 悲しみ
  | 'anger'      // 怒り
  | 'mystery'    // 不思議
  | 'neutral';   // 中立

export type IntensityLevel = 
  | 'low'        // 小
  | 'medium'     // 中
  | 'high'       // 大
  | 'extreme';   // 特大

export interface OrbPosition {
  x: number;
  y: number;
  z: number; // 擬似3D用のz軸
  stackIndex: number; // 積み重ね順序
}

export interface DreamStatistics {
  totalDreams: number;
  emotionDistribution: Record<EmotionType, number>;
  averageIntensity: number;
  currentStreak: number;
  longestStreak: number;
  lastDreamDate: Date | null;
}