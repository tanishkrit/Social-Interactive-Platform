import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  Pressable,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { LuxuryDark, MODE_CONFIGS, Spacing, Radius } from '../theme';
import { useAppStore, TimeFilter } from '../store/useAppStore';
import { LuxuryHeader } from '../components/ui/LuxuryHeader';
import { ModeSelector } from '../components/activity/ModeSelector';
import { ActivityCard } from '../components/activity/ActivityCard';
import { BlindDateHeroCard } from '../components/activity/BlindDateHeroCard';

export default function DiscoverScreen() {
  const {
    activeMode,
    activities,
    searchQuery,
    setSearchQuery,
    timeFilter,
    setTimeFilter,
    openDetail,
    setCreateModalOpen,
  } = useAppStore();

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  // Filter activities based on active mode, time filter, and search query
  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      // Mode filter
      if (activeMode !== 'all' && act.mode !== activeMode) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = act.title.toLowerCase().includes(query);
        const matchVenue = act.venue.toLowerCase().includes(query);
        const matchVibes = act.vibes.some((v) => v.toLowerCase().includes(query));
        const matchHost = act.host.name.toLowerCase().includes(query);
        if (!matchTitle && !matchVenue && !matchVibes && !matchHost) {
          return false;
        }
      }
      // Time filter
      if (timeFilter === 'today' && !act.dateDisplay.toLowerCase().includes('tonight') && !act.dateDisplay.toLowerCase().includes('today')) {
        return false;
      }
      if (timeFilter === 'weekend' && !act.dateDisplay.toLowerCase().includes('saturday') && !act.dateDisplay.toLowerCase().includes('sunday') && !act.dateDisplay.toLowerCase().includes('weekend')) {
        return false;
      }
      return true;
    });
  }, [activities, activeMode, searchQuery, timeFilter]);

  const activeModeConfig = activeMode !== 'all' ? MODE_CONFIGS[activeMode] : null;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Top Header */}
      <LuxuryHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#818CF8"
            colors={['#818CF8']}
          />
        }>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={17} color={LuxuryDark.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search hangouts, venues, vibes..."
              placeholderTextColor={LuxuryDark.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={16} color={LuxuryDark.textMuted} />
              </Pressable>
            )}
          </View>
        </View>

        {/* Time Quick-Filters */}
        <View style={styles.timeFiltersRow}>
          {(['all', 'today', 'weekend'] as TimeFilter[]).map((tf) => {
            const isSelected = timeFilter === tf;
            const label = tf === 'all' ? 'All Times' : tf === 'today' ? '🔥 Tonight' : '⚡ This Weekend';
            return (
              <Pressable
                key={tf}
                onPress={() => setTimeFilter(tf)}
                style={[styles.timeChip, isSelected && styles.activeTimeChip]}>
                <Text style={[styles.timeChipText, isSelected && styles.activeTimeChipText]}>
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Mode Selector */}
        <ModeSelector />

        {/* Active Mode Banner */}
        {activeModeConfig && (
          <View style={styles.activeBannerWrapper}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.04)', 'rgba(255, 255, 255, 0.01)']}
              style={[styles.activeBanner, { borderColor: activeModeConfig.accent }]}>
              <View style={styles.activeBannerLeft}>
                <Text style={styles.bannerEmoji}>{activeModeConfig.emoji}</Text>
                <View>
                  <Text style={[styles.bannerTitle, { color: activeModeConfig.accent }]}>
                    {activeModeConfig.label}
                  </Text>
                  <Text style={styles.bannerTagline}>{activeModeConfig.tagline}</Text>
                </View>
              </View>
              <View style={styles.bannerCountBadge}>
                <Text style={styles.bannerCountText}>
                  {filteredActivities.length} available
                </Text>
              </View>
            </LinearGradient>
          </View>
        )}

        {/* Show Blind Date Hero card if in blind_date mode or all modes */}
        {(activeMode === 'all' || activeMode === 'blind_date') && (
          <BlindDateHeroCard />
        )}

        {/* Section Header */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>
            {activeMode === 'all' ? 'Happening Around You' : `${activeModeConfig?.label} Hangouts`}
          </Text>
          <Text style={styles.sectionHeaderCount}>
            {filteredActivities.length} {filteredActivities.length === 1 ? 'activity' : 'activities'}
          </Text>
        </View>

        {/* Activity Cards List */}
        {filteredActivities.length > 0 ? (
          filteredActivities.map((act) => (
            <ActivityCard
              key={act.id}
              activity={act}
              onPress={() => openDetail(act)}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="sparkles-outline" size={40} color={LuxuryDark.textMuted} />
            <Text style={styles.emptyStateTitle}>No hangouts found</Text>
            <Text style={styles.emptyStateSub}>
              Be the first to host an activity in this mode!
            </Text>
            <Pressable
              style={styles.emptyHostBtn}
              onPress={() => setCreateModalOpen(true)}>
              <Text style={styles.emptyHostBtnText}>+ Host Hangout</Text>
            </Pressable>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Floating Host CTA Button */}
      <Pressable
        style={styles.floatingCta}
        onPress={() => setCreateModalOpen(true)}>
        <LinearGradient
          colors={['#6366F1', '#4F46E5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.floatingCtaGradient}>
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.floatingCtaText}>Host</Text>
        </LinearGradient>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: LuxuryDark.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  searchSection: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: LuxuryDark.text,
    fontSize: 14,
  },
  timeFiltersRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: 8,
    marginTop: Spacing.xs,
    marginBottom: 2,
  },
  timeChip: {
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: Radius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  activeTimeChip: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#818CF8',
  },
  timeChipText: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  activeTimeChipText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  activeBannerWrapper: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  activeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    backgroundColor: LuxuryDark.card,
  },
  activeBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  bannerEmoji: {
    fontSize: 24,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  bannerTagline: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  bannerCountBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: Radius.xs,
  },
  bannerCountText: {
    color: LuxuryDark.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  sectionHeaderTitle: {
    color: LuxuryDark.text,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  sectionHeaderCount: {
    color: LuxuryDark.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xxxl,
    gap: 8,
  },
  emptyStateTitle: {
    color: LuxuryDark.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },
  emptyStateSub: {
    color: LuxuryDark.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    maxWidth: 240,
  },
  emptyHostBtn: {
    marginTop: Spacing.sm,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderWidth: 1,
    borderColor: '#818CF8',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: Radius.sm,
  },
  emptyHostBtnText: {
    color: '#818CF8',
    fontSize: 13,
    fontWeight: '700',
  },
  floatingCta: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    borderRadius: 999,
    elevation: 8,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  floatingCtaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 999,
    gap: 6,
  },
  floatingCtaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
});
