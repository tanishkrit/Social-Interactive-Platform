import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Spacing, Radii } from '../theme';
import PremiumEmoji from './PremiumEmoji';

interface BlindDateBannerProps {
  onEnterLounge: () => void;
}

export const BlindDateBanner: React.FC<BlindDateBannerProps> = ({ onEnterLounge }) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#2D124D', '#190A2E', '#0E051C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.contentRow}>
          <View style={styles.iconAura}>
            <PremiumEmoji name="custom_blind_date" size={32} glowing glowColor="#C084FC" />
          </View>

          <View style={styles.textContainer}>
            <View style={styles.badgeRow}>
              <View style={styles.livePulseDot} />
              <Text style={styles.badgeText}>LIVE MYSTERY RADAR</Text>
            </View>
            <Text style={styles.title}>Blind Date Chemistry</Text>
            <Text style={styles.subtitle}>
              Matched on taste & vibes. Photos stay veiled until mutual consent.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={onEnterLounge}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Enter Mystery Lounge</Text>
          <Ionicons name="arrow-forward" size={15} color="#FFFFFF" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(168, 85, 247, 0.45)',
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  gradient: {
    padding: Spacing.lg,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconAura: {
    width: 52,
    height: 52,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(168, 85, 247, 0.18)',
    borderWidth: 1,
    borderColor: '#A855F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  livePulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
    marginRight: 6,
  },
  badgeText: {
    color: '#C084FC',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  subtitle: {
    color: '#D8B4FE',
    fontSize: 12,
    lineHeight: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8A2BE2',
    paddingVertical: 10,
    borderRadius: Radii.full,
    shadowColor: '#8A2BE2',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
