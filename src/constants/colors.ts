// カラーパレット定義

export const Colors = {
  // 基本カラー
  primary: '#6B5B95',      // パープル（メインカラー）
  secondary: '#88B0D3',    // スカイブルー
  tertiary: '#FFB6C1',     // ライトピンク
  
  // 背景色
  background: {
    light: '#F5F5F7',
    dark: '#1C1C1E',
    card: '#FFFFFF',
    cardDark: '#2C2C2E',
  },
  
  // テキストカラー
  text: {
    primary: '#000000',
    secondary: '#666666',
    tertiary: '#999999',
    inverse: '#FFFFFF',
    primaryDark: '#FFFFFF',
    secondaryDark: '#A0A0A0',
  },
  
  // 感情カラー（メイン）
  emotions: {
    joy: '#FFD700',        // ゴールド
    fear: '#4B0082',       // インディゴ
    love: '#FF69B4',       // ホットピンク
    sadness: '#4169E1',    // ロイヤルブルー
    anger: '#DC143C',      // クリムゾン
    mystery: '#C0C0C0',    // シルバー
    neutral: '#808080',    // グレー
  },
  
  // グラデーション用
  gradients: {
    joy: ['#FFD700', '#FFA500', '#FFE4B5'],
    fear: ['#4B0082', '#8A2BE2', '#9370DB'],
    love: ['#FF69B4', '#FFB6C1', '#FFC0CB'],
    sadness: ['#4169E1', '#6495ED', '#87CEEB'],
    anger: ['#DC143C', '#FF0000', '#FF6347'],
    mystery: ['#C0C0C0', '#E5E5E5', '#F5F5F5'],
    neutral: ['#808080', '#A9A9A9', '#D3D3D3'],
    // 時間帯グラデーション
    dawn: ['#FF9A9E', '#FAD0C4', '#FBC2EB'],
    day: ['#667EEA', '#764BA2', '#F093FB'],
    dusk: ['#FA709A', '#FEE140', '#FA709A'],
    night: ['#0F2027', '#203A43', '#2C5364'],
  },
  
  // UI要素
  ui: {
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3',
    border: '#E0E0E0',
    borderDark: '#3A3A3C',
    shadow: 'rgba(0, 0, 0, 0.1)',
    shadowDark: 'rgba(0, 0, 0, 0.3)',
  },
  
  // 透明度付きカラー
  transparent: {
    black10: 'rgba(0, 0, 0, 0.1)',
    black20: 'rgba(0, 0, 0, 0.2)',
    black50: 'rgba(0, 0, 0, 0.5)',
    white10: 'rgba(255, 255, 255, 0.1)',
    white20: 'rgba(255, 255, 255, 0.2)',
    white50: 'rgba(255, 255, 255, 0.5)',
    white80: 'rgba(255, 255, 255, 0.8)',
  },
};

// ダークモード用のカラーマップ
export const DarkColors = {
  ...Colors,
  primary: '#9B8BC5',
  background: {
    light: '#1C1C1E',
    dark: '#000000',
    card: '#2C2C2E',
    cardDark: '#1C1C1E',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#A0A0A0',
    tertiary: '#707070',
    inverse: '#000000',
    primaryDark: '#000000',
    secondaryDark: '#666666',
  },
};

export default Colors;