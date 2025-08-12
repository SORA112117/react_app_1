import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Spacing, FontSize, BorderRadius } from '../../constants/dimensions';
import useDreamStore from '../../store/dreamStore';
import { EMOTION_COLORS } from '../../types/orb';

const AnalyticsScreen = () => {
  const { statistics, dreams } = useDreamStore();

  const emotionStats = Object.entries(statistics.emotionDistribution).map(([emotion, count]) => ({
    emotion,
    count,
    percentage: statistics.totalDreams > 0 ? (count / statistics.totalDreams) * 100 : 0,
    color: EMOTION_COLORS[emotion as keyof typeof EMOTION_COLORS]?.[0] || Colors.text.tertiary,
  }));

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 全体統計 */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>全体統計</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{statistics.totalDreams}</Text>
            <Text style={styles.statLabel}>総記録数</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {statistics.averageIntensity.toFixed(1)}
            </Text>
            <Text style={styles.statLabel}>平均印象度</Text>
          </View>
        </View>
      </View>

      {/* 感情分布 */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>感情分布</Text>
        {emotionStats.length > 0 ? (
          emotionStats.map((stat) => (
            <View key={stat.emotion} style={styles.emotionRow}>
              <View style={styles.emotionInfo}>
                <View
                  style={[styles.emotionDot, { backgroundColor: stat.color }]}
                />
                <Text style={styles.emotionLabel}>{stat.emotion}</Text>
                <Text style={styles.emotionCount}>{stat.count}回</Text>
              </View>
              <View style={styles.emotionBarContainer}>
                <View
                  style={[
                    styles.emotionBar,
                    {
                      width: `${stat.percentage}%`,
                      backgroundColor: stat.color,
                    },
                  ]}
                />
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>データがありません</Text>
        )}
      </View>

      {/* 記録傾向 */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>記録傾向</Text>
        <Text style={styles.infoText}>
          最終記録日: {
            statistics.lastDreamDate
              ? new Date(statistics.lastDreamDate).toLocaleDateString('ja-JP')
              : 'なし'
          }
        </Text>
        <Text style={styles.infoText}>
          現在のストリーク: {statistics.currentStreak}日
        </Text>
        <Text style={styles.infoText}>
          最長ストリーク: {statistics.longestStreak}日
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  card: {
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
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  statsGrid: {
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
  emotionRow: {
    marginBottom: Spacing.md,
  },
  emotionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  emotionDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: Spacing.sm,
  },
  emotionLabel: {
    flex: 1,
    fontSize: FontSize.base,
    color: Colors.text.primary,
  },
  emotionCount: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
  },
  emotionBarContainer: {
    height: 8,
    backgroundColor: Colors.ui.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  emotionBar: {
    height: '100%',
    borderRadius: 4,
  },
  emptyText: {
    fontSize: FontSize.base,
    color: Colors.text.tertiary,
    textAlign: 'center',
    paddingVertical: Spacing.lg,
  },
  infoText: {
    fontSize: FontSize.base,
    color: Colors.text.secondary,
    marginBottom: Spacing.sm,
  },
});

export default AnalyticsScreen;