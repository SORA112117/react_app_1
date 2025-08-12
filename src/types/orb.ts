// オーブ表現の型定義

import { EmotionType, IntensityLevel } from './dream';

export interface OrbStyle {
  size: number;           // オーブのサイズ
  color: string;          // メインカラー
  gradientColors: string[]; // グラデーション用カラー配列
  opacity: number;        // 透明度
  glowIntensity: number;  // 光の強度
  borderWidth?: number;   // 境界線の太さ
  borderColor?: string;   // 境界線の色
}

export interface OrbAnimation {
  type: 'pulse' | 'float' | 'spin' | 'glow' | 'none';
  duration: number;       // アニメーション時間（ms）
  delay?: number;         // 遅延時間（ms）
  loop?: boolean;         // ループするか
}

export interface MemoryOrb {
  dreamId: string;        // 関連する夢のID
  style: OrbStyle;        // ビジュアルスタイル
  animation: OrbAnimation; // アニメーション設定
  isSelected: boolean;    // 選択状態
  isVisible: boolean;     // 表示状態
}

// オーブサイズの計算用定数
export const ORB_SIZES = {
  low: 40,
  medium: 60,
  high: 80,
  extreme: 100,
} as const;

// 感情別のカラーパレット
export const EMOTION_COLORS: Record<EmotionType, string[]> = {
  joy: ['#FFD700', '#FFA500', '#FFE4B5'],        // ゴールド系
  fear: ['#4B0082', '#8A2BE2', '#9370DB'],       // パープル系
  love: ['#FF69B4', '#FFB6C1', '#FFC0CB'],      // ピンク系
  sadness: ['#4169E1', '#6495ED', '#87CEEB'],   // ブルー系
  anger: ['#DC143C', '#FF0000', '#FF6347'],     // レッド系
  mystery: ['#C0C0C0', '#E5E5E5', '#F5F5F5'],   // シルバー系
  neutral: ['#808080', '#A9A9A9', '#D3D3D3'],   // グレー系
};