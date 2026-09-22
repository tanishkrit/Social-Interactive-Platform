import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityModeKey, MODE_CONFIGS, LuxuryDark, Spacing } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

const ALL_MODES: ActivityModeKey[] = [
  'dating',
  'blind_date',
  'travel',
  'gaming',
  'clubbing',
  'sports',
];

export const ModeSelector: React.FC = () => {
  const { activeMode, setActiveMode, activities } = useAppStore();

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* "All" Mode Pill */}
        <Pressable
          style={styles.pillPressable}
          onPress={() => setActiveMode('all')}>
          {activeMode === 'all' ? (
            <LinearGradient
              colors={['#4F46E5', '#6366F1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.pillGradient, styles.activeGlow]}>
              <Text style={styles.pillEmoji}>✨</Text>
              <Text style={styles.activePillText}>All Modes</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{activities.length}</Text>
              </View>
            </LinearGradient>
          ) : (
            <View style={styles.inactivePill}>
              <Text style={styles.pillEmoji}>✨</Text>
              <Text style={styles.inactivePillText}>All Modes</Text>
            </View>
          )}
        </Pressable>

        {/* Mode Specific Pills */}
        {ALL_MODES.map((modeKey) => {
          const cfg = MODE_CONFIGS[modeKey];
          const isSelected = activeMode === modeKey;
          const count = activities.filter((a) => a.mode === modeKey).length;

          return (
            <Pressable
              key={modeKey}
              style={styles.pillPressable}
              onPress={() => setActiveMode(modeKey)}>
              {isSelected ? (
                <LinearGradient
                  colors={cfg.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    styles.pillGradient,
                    { shadowColor: cfg.accent, shadowOpacity: 0.5, shadowRadius: 10 },
                  ]}>
                  <Text style={styles.pillEmoji}>{cfg.emoji}</Text>
                  <Text style={styles.activePillText}>{cfg.label}</Text>
                  <View style={[styles.countBadge, { backgroundColor: 'rgba(0,0,0,0.3)' }]}>
                    <Text style={styles.countText}>{count}</Text>
                  </View>
                </LinearGradient>
              ) : (
                <View style={styles.inactivePill}>
                  <Text style={styles.pillEmoji}>{cfg.emoji}</Text>
                  <Text style={styles.inactivePillText}>{cfg.label}</Text>
                  {count > 0 && (
                    <View style={styles.inactiveCountBadge}>
                      <Text style={styles.inactiveCountText}>{count}</Text>
                    </View>
                  )}
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: Spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    flexDirection: 'row',
  },
  pillPressable: {
    borderRadius: 999,
  },
  pillGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    gap: 6,
    elevation: 4,
  },
  activeGlow: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
  },
  inactivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: LuxuryDark.cardElevated,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    gap: 6,
  },
  pillEmoji: {
    fontSize: 14,
  },
  activePillText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  inactivePillText: {
    color: LuxuryDark.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  countBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  inactiveCountBadge: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
  },
  inactiveCountText: {
    color: LuxuryDark.textMuted,
    fontSize: 10,
    fontWeight: '600',
  },
});
