# React Native MyApp プロジェクト

## プロジェクト概要
React Nativeで開発されたクロスプラットフォームモバイルアプリケーション

## 技術スタック
- React Native 0.81.0
- TypeScript
- React 18.3.1
- iOS (Swift)
- Android (Kotlin)

## セットアップ完了状況
✅ React Nativeプロジェクトの初期化
✅ 依存関係のインストール
✅ iOS/Androidプロジェクト構造の生成

## 開発コマンド

### 一般的なコマンド
```bash
# メトロバンドラーの起動
npm start

# キャッシュのリセット付きでメトロバンドラーを起動
npm start -- --reset-cache
```

### iOS開発
```bash
# iOS依存関係のインストール（初回のみ）
cd ios && pod install && cd ..

# iOSシミュレーターで実行
npm run ios

# または Xcodeプロジェクトを開く
open ios/MyApp.xcodeproj
```

### Android開発
```bash
# Androidエミュレーターで実行
npm run android

# Android Studioでプロジェクトを開く
open -a "Android Studio" android
```

### テスト
```bash
# テストの実行
npm test

# テストをウォッチモードで実行
npm test -- --watch
```

### Lint
```bash
# ESLintの実行
npm run lint
```

## プロジェクト構造
- `App.tsx` - メインアプリケーションコンポーネント
- `index.js` - アプリケーションエントリーポイント
- `ios/` - iOSプラットフォーム固有のコード
- `android/` - Androidプラットフォーム固有のコード
- `__tests__/` - テストファイル

## 重要なルール

### 📝 必須のログ記録ルール

#### 1. エラー修正ログ
**必須ルール: エラーが発生し解決した場合、必ず `ERROR_RESOLUTION_LOG.md` を更新すること**
- エラーメッセージを正確に記録
- 根本原因を特定し記載
- 解決手順を詳細に記録
- 今後の予防策を追加
- 同じミスを繰り返さないための知識ベースとして活用

#### 2. プロジェクト進行ログ
**必須ルール: 機能追加・変更・重要な更新を行った場合、必ず `PROJECT_PROGRESS_LOG.md` を更新すること**
- 実装した機能や変更内容を記録
- 使用した技術やアプローチを記載
- 今後の改善点や課題を記録
- プロジェクトの成長履歴として保存

## 次のステップ
1. iOS: `cd ios && pod install` を実行してCocoaPodsの依存関係をインストール
2. 開発サーバーの起動: `npm start`
3. アプリの実行: `npm run ios` または `npm run android`