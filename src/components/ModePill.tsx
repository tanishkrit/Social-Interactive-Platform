import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors, ActivityModeKey } from '../theme/colors';
import { Spacing, Radii } from '../theme';
import PremiumEmoji from './PremiumEmoji';

interface ModePillProps {
  modeKey: ActivityModeKey | 'all';
  isSelected: boolean;
  onPress: () => void;
}

export const ModePill: React.FC<ModePillProps> = ({ modeKey, isSelected, onPress }) => {
  if (modeKey === 'all') {
    return (
      <TouchableOpacity
        style={[styles.pill, isSelected ? styles.pillSelectedAll : styles.pillDefault]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <PremiumEmoji name="sparkles" size={15} style={{ marginRight: 6 }} />
        <Text style={[styles.text, isSelected ? styles.textSelected : styles.textDefault]}>
          All Vibes
        </Text>
      </TouchableOpacity>
    );
  }

  const mode = Colors.modes[modeKey];

  return (
    <TouchableOpacity
      style={[
        styles.pill,
        isSelected
          ? {
              backgroundColor: mode.soft,
              borderColor: mode.primary,
              shadowColor: mode.primary,
              shadowOpacity: 0.4,
              shadowRadius: 8,
              elevation: 4,
            }
          : styles.pillDefault,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <PremiumEmoji name={mode.emoji} size={15} style={{ marginRight: 6 }} />
      <Text
        style={[
          styles.text,
          isSelected ? { color: mode.primary, fontWeight: '700' } : styles.textDefault,
        ]}
      >
        {mode.title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    borderRadius: Radii.full,
    borderWidth: 1,
    marginRight: Spacing.sm,
  },
  pillDefault: {
    backgroundColor: '#11131F',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  pillSelectedAll: {
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    borderColor: '#6366F1',
    shadowColor: '#6366F1',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  textDefault: {
    color: '#94A3B8',
  },
  textSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  emoji: {
    fontSize: 14,
    marginRight: 6,
  },
});
