import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { HeaderBar } from '../../components/HeaderBar';
import { ModePill } from '../../components/ModePill';
import { ActivityCard } from '../../components/ActivityCard';
import { BlindDateBanner } from '../../components/BlindDateBanner';
import { CreateActivityModal } from '../../components/CreateActivityModal';
import { useAppStore } from '../../store/useAppStore';
import { useChatStore } from '../../store/useChatStore';
import { Colors, ActivityModeKey } from '../../theme/colors';
import { TimeFilter } from '../../types/activity';
import { Spacing, Radii } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';

const ALL_MODES: ActivityModeKey[] = ['clubbing', 'sports', 'dating', 'gaming', 'travel', 'blind_date'];

const TIME_FILTERS: { key: TimeFilter; label: string; emoji?: string }[] = [
  { key: 'all', label: 'All Times' },
  { key: 'tonight', label: 'Tonight', emoji: 'fire' },
  { key: 'this_weekend', label: 'This Weekend' },
  { key: 'upcoming', label: 'Upcoming' },
];

export default function FeedScreen() {
  const router = useRouter();
  const activities = useAppStore((s) => s.activities);
  const selectedMode = useAppStore((s) => s.selectedMode);
  const setSelectedMode = useAppStore((s) => s.setSelectedMode);
  const selectedTimeFilter = useAppStore((s) => s.selectedTimeFilter);
  const setSelectedTimeFilter = useAppStore((s) => s.setSelectedTimeFilter);
  const searchQuery = useAppStore((s) => s.searchQuery);
  const setSearchQuery = useAppStore((s) => s.setSearchQuery);
  const toggleRsvp = useAppStore((s) => s.toggleRsvp);

  const startDirectChat = useChatStore((s) => s.startDirectChat);
  const joinSquadRoom = useChatStore((s) => s.joinSquadRoom);

  const [createModalVisible, setCreateModalVisible] = useState(false);

  // Filter activities
  const filteredActivities = activities.filter((act) => {
    // Mode match
    if (selectedMode && act.mode !== selectedMode) return false;

    // Time filter
    if (selectedTimeFilter !== 'all' && act.timeFilter !== selectedTimeFilter) {
      if (selectedTimeFilter === 'tonight' && !act.dateTime.toLowerCase().includes('tonight')) {
        return false;
      }
      if (
        selectedTimeFilter === 'this_weekend' &&
        !act.dateTime.toLowerCase().includes('tomorrow') &&
        !act.dateTime.toLowerCase().includes('friday') &&
        !act.dateTime.toLowerCase().includes('saturday') &&
        !act.dateTime.toLowerCase().includes('sunday')
      ) {
        return false;
      }
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = act.title.toLowerCase().includes(q);
      const matchLocation = act.location.toLowerCase().includes(q);
      const matchTags = act.tags.some((t) => t.toLowerCase().includes(q));
      const matchHost = act.host.name.toLowerCase().includes(q) || act.host.username.toLowerCase().includes(q);
      if (!matchTitle && !matchLocation && !matchTags && !matchHost) return false;
    }

    return true;
  });

  const handleMessageHost = (host: any) => {
    const roomId = startDirectChat({
      id: host.id,
      name: host.name,
      username: host.username,
      avatar: host.avatar,
    });
    router.push({
      pathname: '/chat/[id]' as any,
      params: { id: roomId },
    });
  };

  const handleOpenActivityChat = (activity: any) => {
    const roomId = joinSquadRoom(activity);
    router.push({
      pathname: '/chat/[id]' as any,
      params: { id: roomId },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        onOpenCreate={() => setCreateModalVisible(true)}
        onOpenProfile={() => router.push('/(tabs)/profile' as any)}
      />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color="#94A3B8" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search raves, padel, dates, speakeasies..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery ? (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={16} color="#94A3B8" />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        {/* Time Filters */}
        <View style={styles.timeFiltersRow}>
          {TIME_FILTERS.map((tf) => (
            <TouchableOpacity
              key={tf.key}
              style={[
                styles.timeFilterChip,
                selectedTimeFilter === tf.key && styles.timeFilterChipActive,
              ]}
              onPress={() => setSelectedTimeFilter(tf.key)}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text
                  style={[
                    styles.timeFilterText,
                    selectedTimeFilter === tf.key && styles.timeFilterTextActive,
                  ]}
                >
                  {tf.label}
                </Text>
                {tf.emoji ? (
                  <PremiumEmoji name={tf.emoji} size={13} style={{ marginLeft: 4 }} />
                ) : null}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Mode Selector Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.modePillsScroll}
        >
          <ModePill
            modeKey="all"
            isSelected={selectedMode === null}
            onPress={() => setSelectedMode(null)}
          />
          {ALL_MODES.map((key) => (
            <ModePill
              key={key}
              modeKey={key}
              isSelected={selectedMode === key}
              onPress={() => setSelectedMode(selectedMode === key ? null : key)}
            />
          ))}
        </ScrollView>

        {/* Blind Date Mystery Hero Banner */}
        {(!selectedMode || selectedMode === 'blind_date') && (
          <BlindDateBanner
            onEnterLounge={() => {
              router.push({
                pathname: '/chat/[id]' as any,
                params: { id: 'room-blind-date' },
              });
            }}
          />
        )}

        {/* Activity Feed Section Header */}
        <View style={styles.feedHeaderRow}>
          <Text style={styles.feedSectionTitle}>
            {selectedMode ? Colors.modes[selectedMode].title : 'Active Hangouts'}
          </Text>
          <Text style={styles.feedCountText}>
            {filteredActivities.length} available
          </Text>
        </View>

        {/* Activity Cards List */}
        <View style={styles.cardsList}>
          {filteredActivities.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={48} color="#334155" />
              <Text style={styles.emptyTitle}>No hangouts found</Text>
              <Text style={styles.emptySubtitle}>
                Be the first to host an activity in this category!
              </Text>
              <TouchableOpacity
                style={styles.emptyHostBtn}
                onPress={() => setCreateModalVisible(true)}
              >
                <Text style={styles.emptyHostBtnText}>+ Host Hangout</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filteredActivities.map((act) => (
              <ActivityCard
                key={act.id}
                activity={act}
                onPress={() => router.push(`/activity/${act.id}` as any)}
                onRsvp={() => router.push(`/activity/${act.id}` as any)}
                onMessageHost={() => handleMessageHost(act.host)}
                onPressHost={() => router.push(`/user/${act.host.username || act.host.id}` as any)}
              />
            ))
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Create Activity Modal */}
      <CreateActivityModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  scroll: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131625',
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
  },
  timeFiltersRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    gap: 6,
  },
  timeFilterChip: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radii.full,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  timeFilterChipActive: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#6366F1',
  },
  timeFilterText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  timeFilterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  modePillsScroll: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  feedHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  feedSectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  feedCountText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },
  cardsList: {
    paddingHorizontal: Spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    backgroundColor: '#111422',
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
  },
  emptySubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  emptyHostBtn: {
    marginTop: Spacing.lg,
    backgroundColor: '#6366F1',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: Radii.full,
  },
  emptyHostBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
