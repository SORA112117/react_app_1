import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Spacing, FontSize, BorderRadius } from '../../constants/dimensions';
import { EmotionType, IntensityLevel } from '../../types/dream';
import { EMOTION_COLORS } from '../../types/orb';
import useDreamStore from '../../store/dreamStore';
import { useNavigation } from '@react-navigation/native';

const emotions: { type: EmotionType; label: string; emoji: string }[] = [
  { type: 'joy', label: '喜び', emoji: '😊' },
  { type: 'fear', label: '恐怖', emoji: '😱' },
  { type: 'love', label: '愛', emoji: '❤️' },
  { type: 'sadness', label: '悲しみ', emoji: '😢' },
  { type: 'anger', label: '怒り', emoji: '😠' },
  { type: 'mystery', label: '不思議', emoji: '🤔' },
  { type: 'neutral', label: '中立', emoji: '😐' },
];

const intensities: { level: IntensityLevel; label: string }[] = [
  { level: 'low', label: '弱' },
  { level: 'medium', label: '中' },
  { level: 'high', label: '強' },
  { level: 'extreme', label: '特大' },
];

const DreamEntryScreen = () => {
  const navigation = useNavigation();
  const { addDream } = useDreamStore();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType>('neutral');
  const [selectedIntensity, setSelectedIntensity] = useState<IntensityLevel>('medium');
  const [tags, setTags] = useState('');

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('入力エラー', 'タイトルと内容を入力してください');
      return;
    }

    const dreamData = {
      title: title.trim(),
      content: content.trim(),
      date: new Date(),
      emotion: selectedEmotion,
      intensity: selectedIntensity,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      color: EMOTION_COLORS[selectedEmotion][0],
    };

    await addDream(dreamData);
    
    Alert.alert(
      '保存完了',
      '夢が記録されました',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* タイトル入力 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>タイトル</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="夢のタイトルを入力"
            placeholderTextColor={Colors.text.tertiary}
          />
        </View>

        {/* 内容入力 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>内容</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={content}
            onChangeText={setContent}
            placeholder="夢の内容を詳しく記録してください"
            placeholderTextColor={Colors.text.tertiary}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        {/* 感情選択 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>感情</Text>
          <View style={styles.emotionGrid}>
            {emotions.map((emotion) => (
              <TouchableOpacity
                key={emotion.type}
                style={[
                  styles.emotionButton,
                  selectedEmotion === emotion.type && styles.emotionButtonSelected,
                  selectedEmotion === emotion.type && {
                    backgroundColor: EMOTION_COLORS[emotion.type][0] + '20',
                    borderColor: EMOTION_COLORS[emotion.type][0],
                  },
                ]}
                onPress={() => setSelectedEmotion(emotion.type)}
                activeOpacity={0.7}
              >
                <Text style={styles.emotionEmoji}>{emotion.emoji}</Text>
                <Text style={[
                  styles.emotionLabel,
                  selectedEmotion === emotion.type && { color: EMOTION_COLORS[emotion.type][0] }
                ]}>
                  {emotion.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 印象度選択 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>印象度</Text>
          <View style={styles.intensityRow}>
            {intensities.map((intensity) => (
              <TouchableOpacity
                key={intensity.level}
                style={[
                  styles.intensityButton,
                  selectedIntensity === intensity.level && styles.intensityButtonSelected,
                ]}
                onPress={() => setSelectedIntensity(intensity.level)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.intensityLabel,
                  selectedIntensity === intensity.level && styles.intensityLabelSelected,
                ]}>
                  {intensity.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* タグ入力 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>タグ（オプション）</Text>
          <TextInput
            style={styles.input}
            value={tags}
            onChangeText={setTags}
            placeholder="タグをカンマ区切りで入力"
            placeholderTextColor={Colors.text.tertiary}
          />
        </View>

        {/* 保存ボタン */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>夢を保存</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  scrollView: {
    flex: 1,
    padding: Spacing.md,
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: FontSize.base,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: FontSize.base,
    color: Colors.text.primary,
    borderWidth: 1,
    borderColor: Colors.ui.border,
  },
  textArea: {
    minHeight: 120,
    maxHeight: 200,
  },
  emotionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  emotionButton: {
    width: '30%',
    marginHorizontal: '1.5%',
    marginBottom: Spacing.sm,
    padding: Spacing.sm,
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.ui.border,
    alignItems: 'center',
  },
  emotionButtonSelected: {
    borderWidth: 2,
  },
  emotionEmoji: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  emotionLabel: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
  },
  intensityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  intensityButton: {
    flex: 1,
    marginHorizontal: Spacing.xs,
    padding: Spacing.md,
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.ui.border,
    alignItems: 'center',
  },
  intensityButtonSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  intensityLabel: {
    fontSize: FontSize.base,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  intensityLabelSelected: {
    color: Colors.text.inverse,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
  },
  saveButtonText: {
    color: Colors.text.inverse,
    fontSize: FontSize.base,
    fontWeight: '600',
  },
});

export default DreamEntryScreen;