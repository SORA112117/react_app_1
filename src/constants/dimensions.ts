// サイズ・寸法の定数定義

import { Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const SCREEN_WIDTH = screenWidth;
export const SCREEN_HEIGHT = screenHeight;

// レスポンシブ計算用
export const wp = (percentage: number) => {
  return (percentage * screenWidth) / 100;
};

export const hp = (percentage: number) => {
  return (percentage * screenHeight) / 100;
};

// スペーシング
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

// フォントサイズ
export const FontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  title: 36,
  giant: 48,
} as const;

// ボーダー半径
export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 999,
} as const;

// オーブサイズ
export const OrbDimensions = {
  small: {
    size: 40,
    borderWidth: 2,
    glowRadius: 4,
  },
  medium: {
    size: 60,
    borderWidth: 3,
    glowRadius: 6,
  },
  large: {
    size: 80,
    borderWidth: 4,
    glowRadius: 8,
  },
  extreme: {
    size: 100,
    borderWidth: 5,
    glowRadius: 10,
  },
} as const;

// メモリーパレス関連
export const PalaceDimensions = {
  gridSize: 20,                // グリッドサイズ
  maxStackHeight: 10,          // 最大積み重ね高さ
  orbSpacing: 10,              // オーブ間の間隔
  perspective: 800,            // 2.5D表現の遠近感
  rotationAngle: 15,           // 傾き角度
  maxZoom: 3,                  // 最大ズーム倍率
  minZoom: 0.5,                // 最小ズーム倍率
} as const;

// アニメーション時間
export const AnimationDuration = {
  instant: 0,
  fast: 200,
  normal: 300,
  slow: 500,
  verySlow: 800,
  elastic: 1000,
} as const;

// 影の設定
export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  orb: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
} as const;

export default {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  wp,
  hp,
  Spacing,
  FontSize,
  BorderRadius,
  OrbDimensions,
  PalaceDimensions,
  AnimationDuration,
  Shadows,
};