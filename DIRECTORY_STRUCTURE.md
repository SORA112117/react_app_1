# 📁 DreamOrb ディレクトリ構成

## 🏗️ プロジェクト構造

```
MyApp/
├── src/                          # ソースコード
│   ├── components/               # 再利用可能なコンポーネント
│   │   ├── common/              # 汎用コンポーネント
│   │   │   ├── Button/
│   │   │   ├── Card/
│   │   │   ├── Modal/
│   │   │   └── LoadingSpinner/
│   │   ├── orbs/                # オーブ関連コンポーネント
│   │   │   ├── MemoryOrb/      # 個別オーブコンポーネント
│   │   │   ├── OrbCollection/  # オーブコレクション
│   │   │   └── OrbDetails/     # オーブ詳細表示
│   │   ├── palace/              # メモリーパレス関連
│   │   │   ├── MemoryStack/    # 2.5D積み重ね表現
│   │   │   ├── PalaceView/     # パレス全体ビュー
│   │   │   └── PalaceControls/ # ズーム・パン操作
│   │   ├── animations/          # アニメーションコンポーネント
│   │   │   ├── OrbAnimation/
│   │   │   ├── ParticleEffect/
│   │   │   └── Transitions/
│   │   └── forms/               # フォーム関連
│   │       ├── DreamForm/      # 夢入力フォーム
│   │       ├── EmotionPicker/  # 感情選択UI
│   │       └── DateTimePicker/ # 日時選択
│   │
│   ├── screens/                  # 画面コンポーネント
│   │   ├── Home/                # ホーム画面
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── styles.ts
│   │   │   └── components/
│   │   ├── DreamEntry/          # 夢記録画面
│   │   │   ├── DreamEntryScreen.tsx
│   │   │   ├── styles.ts
│   │   │   └── components/
│   │   ├── MemoryPalace/        # メモリーパレス画面
│   │   │   ├── MemoryPalaceScreen.tsx
│   │   │   ├── styles.ts
│   │   │   └── components/
│   │   ├── Analytics/           # 分析画面
│   │   │   ├── AnalyticsScreen.tsx
│   │   │   ├── styles.ts
│   │   │   └── components/
│   │   ├── Journey/             # ジャーニー画面
│   │   │   ├── JourneyScreen.tsx
│   │   │   ├── styles.ts
│   │   │   └── components/
│   │   ├── Settings/            # 設定画面
│   │   │   ├── SettingsScreen.tsx
│   │   │   ├── styles.ts
│   │   │   └── components/
│   │   └── Onboarding/          # オンボーディング
│   │       ├── OnboardingScreen.tsx
│   │       └── styles.ts
│   │
│   ├── navigation/               # ナビゲーション設定
│   │   ├── AppNavigator.tsx    # メインナビゲーター
│   │   ├── TabNavigator.tsx    # タブナビゲーター
│   │   ├── types.ts            # ナビゲーション型定義
│   │   └── linking.ts          # ディープリンク設定
│   │
│   ├── services/                 # サービスレイヤー
│   │   ├── database/            # データベース関連
│   │   │   ├── Database.ts     # DB初期化・設定
│   │   │   ├── DreamService.ts # 夢データCRUD
│   │   │   ├── migrations/     # DBマイグレーション
│   │   │   └── schemas/        # データスキーマ
│   │   ├── analytics/           # 分析サービス
│   │   │   ├── DreamAnalytics.ts
│   │   │   └── Statistics.ts
│   │   └── notifications/       # 通知サービス
│   │       ├── NotificationService.ts
│   │       └── Reminders.ts
│   │
│   ├── store/                    # 状態管理（Zustand/Redux）
│   │   ├── slices/              # ストアスライス
│   │   │   ├── dreamSlice.ts   # 夢データ
│   │   │   ├── uiSlice.ts      # UI状態
│   │   │   └── userSlice.ts    # ユーザー設定
│   │   ├── actions/             # アクション定義
│   │   ├── selectors/           # セレクター
│   │   └── store.ts            # ストア設定
│   │
│   ├── utils/                    # ユーティリティ関数
│   │   ├── colors.ts            # カラーユーティリティ
│   │   ├── dates.ts             # 日付処理
│   │   ├── animations.ts       # アニメーション設定
│   │   ├── validators.ts       # バリデーション
│   │   └── helpers.ts          # その他ヘルパー
│   │
│   ├── hooks/                    # カスタムフック
│   │   ├── useDreams.ts        # 夢データフック
│   │   ├── useAnimation.ts     # アニメーションフック
│   │   ├── useTheme.ts         # テーマフック
│   │   └── useAnalytics.ts     # 分析フック
│   │
│   ├── constants/                # 定数定義
│   │   ├── colors.ts            # カラーパレット
│   │   ├── emotions.ts         # 感情定義
│   │   ├── dimensions.ts       # サイズ定義
│   │   └── config.ts           # アプリ設定
│   │
│   ├── assets/                   # 静的アセット
│   │   ├── images/              # 画像
│   │   ├── animations/          # Lottieアニメーション
│   │   ├── sounds/              # 音声ファイル
│   │   └── fonts/              # カスタムフォント
│   │
│   └── types/                    # TypeScript型定義
│       ├── dream.ts             # 夢関連の型
│       ├── emotion.ts          # 感情関連の型
│       ├── orb.ts              # オーブ関連の型
│       └── index.ts            # 型エクスポート
│
├── __tests__/                    # テストファイル
│   ├── components/
│   ├── screens/
│   └── services/
│
├── ios/                          # iOSネイティブコード
├── android/                      # Androidネイティブコード
├── docs/                         # ドキュメント
│   ├── API.md
│   ├── COMPONENTS.md
│   └── STYLE_GUIDE.md
│
└── [設定ファイル群]
    ├── package.json
    ├── tsconfig.json
    ├── babel.config.js
    ├── metro.config.js
    ├── .eslintrc.js
    └── .prettierrc.js
```

## 📝 ディレクトリ説明

### components/
- **common/**: ボタン、カード等の汎用コンポーネント
- **orbs/**: メモリーオーブ特有のコンポーネント
- **palace/**: 2.5D表現のメモリーパレス関連
- **animations/**: アニメーション専用コンポーネント
- **forms/**: 入力フォーム関連

### screens/
各画面ごとにディレクトリを分け、以下を含む：
- メインコンポーネント（`XxxScreen.tsx`）
- スタイル定義（`styles.ts`）
- 画面固有のサブコンポーネント（`components/`）

### services/
- **database/**: SQLite/Realm操作、データスキーマ
- **analytics/**: 夢の分析、統計処理
- **notifications/**: プッシュ通知、リマインダー

### store/
状態管理をZustandまたはRedux Toolkitで実装
- グローバル状態の管理
- 非同期処理の制御

### utils/ & hooks/
- 再利用可能なユーティリティ関数
- カスタムReactフック

## 🎯 命名規則

### ファイル名
- **コンポーネント**: PascalCase（`MemoryOrb.tsx`）
- **ユーティリティ**: camelCase（`dateHelpers.ts`）
- **定数**: camelCase（`colors.ts`）
- **型定義**: camelCase（`dream.ts`）

### ディレクトリ名
- **コンポーネント系**: PascalCase（`MemoryPalace/`）
- **その他**: kebab-case または camelCase

### エクスポート
- 各ディレクトリに`index.ts`を配置して再エクスポート
- バレルエクスポートパターンの使用

## 🔧 開発のベストプラクティス

1. **単一責任の原則**: 各コンポーネントは1つの責務のみ
2. **DRY原則**: 共通ロジックはutils/hooksに抽出
3. **型安全性**: TypeScriptを最大限活用
4. **テスト可能性**: テストしやすい構造を維持
5. **パフォーマンス**: 遅延読み込みとメモ化を活用