import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Spacing, FontSize, BorderRadius } from '../../constants/dimensions';
import useDreamStore from '../../store/dreamStore';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const { dreams, statistics, isLoading, loadDreams } = useDreamStore();

  useEffect(() => {
    loadDreams();
  }, []);

  const recentDreams = dreams.slice(-5).reverse();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 統計カード */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>あなたの夢の記録</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{statistics.totalDreams}</Text>
            <Text style={styles.statLabel}>総記録数</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{statistics.currentStreak}</Text>
            <Text style={styles.statLabel}>連続記録</Text>
          </View>
        </View>
      </View>

      {/* 記録ボタン */}
      <TouchableOpacity
        style={styles.recordButton}
        onPress={() => navigation.navigate('DreamEntry')}
        activeOpacity={0.8}
      >
        <Text style={styles.recordButtonText}>新しい夢を記録する</Text>
      </TouchableOpacity>

      {/* 最近の夢 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>最近の夢</Text>
        {recentDreams.length > 0 ? (
          recentDreams.map((dream) => (
            <TouchableOpacity
              key={dream.id}
              style={styles.dreamCard}
              onPress={() => navigation.navigate('DreamDetail', { dreamId: dream.id })}
              activeOpacity={0.7}
            >
              <View style={[styles.emotionIndicator, { backgroundColor: dream.color }]} />
              <View style={styles.dreamContent}>
                <Text style={styles.dreamTitle} numberOfLines={1}>
                  {dream.title}
                </Text>
                <Text style={styles.dreamDate}>
                  {new Date(dream.date).toLocaleDateString('ja-JP')}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>まだ夢が記録されていません</Text>
            <Text style={styles.emptySubtext}>最初の夢を記録してみましょう！</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background.light,
  },
  statsCard: {
    backgroundColor: Colors.background.card,
    margin: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    shadowColor: Colors.ui.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSize.xxxl,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  recordButton: {
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  recordButtonText: {
    color: Colors.text.inverse,
    fontSize: FontSize.base,
    fontWeight: '600',
  },
  section: {
    padding: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  dreamCard: {
    flexDirection: 'row',
    backgroundColor: Colors.background.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    shadowColor: Colors.ui.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  emotionIndicator: {
    width: 4,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.md,
  },
  dreamContent: {
    flex: 1,
  },
  dreamTitle: {
    fontSize: FontSize.base,
    fontWeight: '500',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  dreamDate: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  emptyText: {
    fontSize: FontSize.base,
    color: Colors.text.secondary,
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    fontSize: FontSize.sm,
    color: Colors.text.tertiary,
  },
});

export default HomeScreen;