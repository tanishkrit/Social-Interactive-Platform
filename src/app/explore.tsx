import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { LuxuryDark, MODE_CONFIGS, ActivityModeKey, Spacing, Radius } from '../theme';
import { useAppStore } from '../store/useAppStore';

const ALL_MODES: ActivityModeKey[] = [
  'dating',
  'blind_date',
  'travel',
  'gaming',
  'clubbing',
  'sports',
];

const HOTSPOTS = [
  {
    name: 'Arts District Jazz & Speakeasies',
    mode: 'dating' as ActivityModeKey,
    vibe: 'Low light • Artisan cocktails',
    count: '6 active hangouts',
    distance: '2.1 km',
  },
  {
    name: 'Kilo Industrial Techno Warehouse',
    mode: 'clubbing' as ActivityModeKey,
    vibe: 'Martin Audio sound • Afterhours',
    count: '14 ravers down',
    distance: '4.8 km',
  },
  {
    name: 'Apex Glass Padel Arena',
    mode: 'sports' as ActivityModeKey,
    vibe: 'Panoramic courts • Level 3.5+',
    count: '4 matches today',
    distance: '3.2 km',
  },
  {
    name: 'Coastline Stargazing Route',
    mode: 'travel' as ActivityModeKey,
    vibe: 'Big Sur cliffs • Astro photography',
    count: '2 expeditions',
    distance: '85 km',
  },
];

export default function ExploreScreen() {
  const router = useRouter();
  const { setActiveMode, activities } = useAppStore();

  const handleSelectMode = (mode: ActivityModeKey) => {
    setActiveMode(mode);
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>CURATED CITY RADAR</Text>
          <Text style={styles.headerTitle}>Hotspots & Circles</Text>
        </View>

        {/* Live City Pulse Banner */}
        <View style={styles.pulseCard}>
          <LinearGradient
            colors={['rgba(99, 102, 241, 0.25)', 'rgba(20, 23, 36, 0.9)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.pulseGradient}>
            <View style={styles.pulseHeader}>
              <View style={styles.pulseIndicator}>
                <View style={styles.pulseDot} />
                <Text style={styles.pulseText}>LIVE ACTIVITY RADAR</Text>
              </View>
              <Text style={styles.pulseCity}>Metro Downtown</Text>
            </View>
            <Text style={styles.pulseTitle}>
              {activities.length * 3 + 12} people planning activities tonight
            </Text>
            <Text style={styles.pulseDescription}>
              Peak hangout hours: 8:00 PM – 2:00 AM. High demand in Clubbing & Speakeasy Jazz.
            </Text>
          </LinearGradient>
        </View>

        {/* Modes Grid */}
        <Text style={styles.sectionTitle}>Explore by Mode</Text>
        <View style={styles.modesGrid}>
          {ALL_MODES.map((modeKey) => {
            const cfg = MODE_CONFIGS[modeKey];
            const modeCount = activities.filter((a) => a.mode === modeKey).length;

            return (
              <Pressable
                key={modeKey}
                style={({ pressed }) => [styles.modeGridCard, pressed && { opacity: 0.85 }]}
                onPress={() => handleSelectMode(modeKey)}>
                <LinearGradient
                  colors={[cfg.badgeBg, 'rgba(20, 23, 36, 0.95)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.modeCardInner, { borderColor: cfg.accent }]}>
                  <View style={styles.modeCardTop}>
                    <Text style={styles.modeCardEmoji}>{cfg.emoji}</Text>
                    <View style={[styles.modeCountPill, { backgroundColor: cfg.badgeBg }]}>
                      <Text style={[styles.modeCountText, { color: cfg.accent }]}>
                        {modeCount} open
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.modeCardName}>{cfg.label}</Text>
                  <Text style={styles.modeCardTagline} numberOfLines={2}>
                    {cfg.tagline}
                  </Text>
                </LinearGradient>
              </Pressable>
            );
          })}
        </View>

        {/* Trending Spots */}
        <Text style={styles.sectionTitle}>Trending Venues & Spots</Text>
        <View style={styles.spotsContainer}>
          {HOTSPOTS.map((spot, idx) => {
            const cfg = MODE_CONFIGS[spot.mode];
            return (
              <Pressable
                key={idx}
                style={styles.spotCard}
                onPress={() => handleSelectMode(spot.mode)}>
                <View style={[styles.spotAccentBar, { backgroundColor: cfg.accent }]} />
                <View style={styles.spotContent}>
                  <View style={styles.spotTop}>
                    <Text style={styles.spotName}>{spot.name}</Text>
                    <Text style={styles.spotDistance}>{spot.distance}</Text>
                  </View>
                  <Text style={styles.spotVibe}>{spot.vibe}</Text>
                  <View style={styles.spotFooter}>
                    <View style={[styles.spotModeBadge, { backgroundColor: cfg.badgeBg }]}>
                      <Text style={[styles.spotModeText, { color: cfg.accent }]}>
                        {cfg.emoji} {cfg.label}
                      </Text>
                    </View>
                    <Text style={styles.spotCount}>{spot.count}</Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: LuxuryDark.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  header: {
    marginBottom: Spacing.md,
  },
  headerSubtitle: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerTitle: {
    color: LuxuryDark.text,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  pulseCard: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.4)',
    marginBottom: Spacing.xl,
  },
  pulseGradient: {
    padding: Spacing.lg,
  },
  pulseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  pulseIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  pulseText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  pulseCity: {
    color: LuxuryDark.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  pulseTitle: {
    color: LuxuryDark.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  pulseDescription: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
  sectionTitle: {
    color: LuxuryDark.text,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
    marginBottom: Spacing.md,
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: Spacing.xl,
  },
  modeGridCard: {
    width: '48%',
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  modeCardInner: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    minHeight: 120,
    justifyContent: 'space-between',
  },
  modeCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  modeCardEmoji: {
    fontSize: 22,
  },
  modeCountPill: {
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: Radius.xs,
  },
  modeCountText: {
    fontSize: 10,
    fontWeight: '700',
  },
  modeCardName: {
    color: LuxuryDark.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  modeCardTagline: {
    color: LuxuryDark.textSecondary,
    fontSize: 11,
    lineHeight: 14,
  },
  spotsContainer: {
    gap: 12,
  },
  spotCard: {
    flexDirection: 'row',
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    overflow: 'hidden',
  },
  spotAccentBar: {
    width: 4,
  },
  spotContent: {
    flex: 1,
    padding: Spacing.md,
  },
  spotTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  spotName: {
    color: LuxuryDark.text,
    fontSize: 14,
    fontWeight: '700',
  },
  spotDistance: {
    color: LuxuryDark.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  spotVibe: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  spotFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  spotModeBadge: {
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: Radius.xs,
  },
  spotModeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  spotCount: {
    color: '#D1D5DB',
    fontSize: 11,
    fontWeight: '500',
  },
});
