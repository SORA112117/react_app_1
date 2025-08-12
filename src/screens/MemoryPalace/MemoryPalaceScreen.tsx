import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Spacing, FontSize } from '../../constants/dimensions';
import useDreamStore from '../../store/dreamStore';

const { width: screenWidth } = Dimensions.get('window');

const MemoryPalaceScreen = () => {
  const { dreams } = useDreamStore();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.palaceContainer}>
        <Text style={styles.title}>メモリーパレス</Text>
        <Text style={styles.subtitle}>
          {dreams.length}個の記憶が保存されています
        </Text>
        
        {/* 仮の2.5D表現プレースホルダー */}
        <View style={styles.palacePlaceholder}>
          <Text style={styles.placeholderText}>
            🏛️{'\n'}メモリーパレスの{'\n'}ビジュアライゼーション{'\n'}（開発中）
          </Text>
        </View>

        {/* オーブプレビュー */}
        <View style={styles.orbGrid}>
          {dreams.slice(0, 9).map((dream) => (
            <View
              key={dream.id}
              style={[
                styles.orb,
                { backgroundColor: dream.color + '40' },
              ]}
            >
              <View
                style={[
                  styles.orbCore,
                  { backgroundColor: dream.color },
                ]}
              />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  palaceContainer: {
    padding: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: 'bold',
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.base,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  palacePlaceholder: {
    height: 300,
    backgroundColor: Colors.background.card,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.ui.border,
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: FontSize.lg,
    color: Colors.text.tertiary,
    textAlign: 'center',
    lineHeight: 30,
  },
  orbGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: Spacing.md,
  },
  orb: {
    width: (screenWidth - Spacing.md * 2) / 3 - Spacing.sm,
    height: (screenWidth - Spacing.md * 2) / 3 - Spacing.sm,
    margin: Spacing.xs,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orbCore: {
    width: '60%',
    height: '60%',
    borderRadius: 999,
    opacity: 0.8,
  },
});

export default MemoryPalaceScreen;