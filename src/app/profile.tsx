import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { LuxuryDark, MODE_CONFIGS, Spacing, Radius } from '../theme';
import { useAppStore } from '../store/useAppStore';
import { ActivityCard } from '../components/activity/ActivityCard';

export default function ProfileScreen() {
  const { userProfile, activities, joinedActivityIds, openDetail } = useAppStore();
  const [activeTab, setActiveTab] = useState<'joined' | 'hosted'>('joined');

  const myJoinedActivities = activities.filter((a) => joinedActivityIds.includes(a.id));
  const myHostedActivities = activities.filter((a) => a.host.id === userProfile.id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <LinearGradient
            colors={['rgba(99, 102, 241, 0.25)', 'rgba(20, 23, 36, 0.95)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileGradient}>
            <View style={styles.profileTopRow}>
              <View style={styles.avatarWrapper}>
                <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
                <View style={styles.verifiedShield}>
                  <Ionicons name="checkmark-circle" size={18} color="#00D2FF" />
                </View>
              </View>

              <View style={styles.profileMeta}>
                <View style={styles.nameRow}>
                  <Text style={styles.userName}>{userProfile.name}, {userProfile.age}</Text>
                </View>
                <Text style={styles.userCity}>📍 {userProfile.city}</Text>

                <View style={styles.reputationRow}>
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={13} color="#FFD700" />
                    <Text style={styles.ratingText}>{userProfile.rating.toFixed(1)}</Text>
                  </View>
                  <View style={styles.hangoutCountBadge}>
                    <Text style={styles.hangoutCountText}>
                      {userProfile.completedHangouts} Hangouts
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Bio */}
            <Text style={styles.bioText}>{userProfile.bio}</Text>

            {/* Badges */}
            <View style={styles.badgesRow}>
              {userProfile.badges.map((badge, idx) => (
                <View key={idx} style={styles.badgePill}>
                  <Ionicons name="ribbon-outline" size={12} color="#818CF8" />
                  <Text style={styles.badgeText}>{badge}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </View>

        {/* Active Modes Checklist */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Active Modes</Text>
          <Text style={styles.sectionSub}>What you are open to doing with others</Text>
          <View style={styles.modesContainer}>
            {userProfile.activeModes.map((modeKey) => {
              const cfg = MODE_CONFIGS[modeKey];
              return (
                <View key={modeKey} style={[styles.modeActiveChip, { borderColor: cfg.accent }]}>
                  <Text style={styles.modeEmoji}>{cfg.emoji}</Text>
                  <Text style={[styles.modeName, { color: cfg.accent }]}>{cfg.label}</Text>
                  <Ionicons name="checkmark-circle" size={14} color={cfg.accent} />
                </View>
              );
            })}
          </View>
        </View>

        {/* Interests & Vibes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vibes & Passions</Text>
          <View style={styles.interestsWrap}>
            {userProfile.interests.map((interest, idx) => (
              <View key={idx} style={styles.interestPill}>
                <Text style={styles.interestText}>#{interest}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Activities Tabs: Joined vs Hosted */}
        <View style={styles.activitiesSection}>
          <View style={styles.subTabRow}>
            <Pressable
              style={[styles.subTab, activeTab === 'joined' && styles.activeSubTab]}
              onPress={() => setActiveTab('joined')}>
              <Text style={[styles.subTabText, activeTab === 'joined' && styles.activeSubTabText]}>
                Going / Joined ({myJoinedActivities.length})
              </Text>
            </Pressable>
            <Pressable
              style={[styles.subTab, activeTab === 'hosted' && styles.activeSubTab]}
              onPress={() => setActiveTab('hosted')}>
              <Text style={[styles.subTabText, activeTab === 'hosted' && styles.activeSubTabText]}>
                My Hosted ({myHostedActivities.length})
              </Text>
            </Pressable>
          </View>

          {activeTab === 'joined' ? (
            myJoinedActivities.length > 0 ? (
              myJoinedActivities.map((act) => (
                <ActivityCard
                  key={act.id}
                  activity={act}
                  onPress={() => openDetail(act)}
                />
              ))
            ) : (
              <View style={styles.emptyActivityBox}>
                <Text style={styles.emptyActivityText}>
                  You haven't joined any hangouts yet. Discover events in the feed!
                </Text>
              </View>
            )
          ) : myHostedActivities.length > 0 ? (
            myHostedActivities.map((act) => (
              <ActivityCard
                key={act.id}
                activity={act}
                onPress={() => openDetail(act)}
              />
            ))
          ) : (
            <View style={styles.emptyActivityBox}>
              <Text style={styles.emptyActivityText}>
                You haven't hosted any hangouts yet. Tap "+ Host" to create one!
              </Text>
            </View>
          )}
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
    paddingTop: Spacing.md,
  },
  profileCard: {
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: Spacing.lg,
  },
  profileGradient: {
    padding: Spacing.lg,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: Spacing.md,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  verifiedShield: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: LuxuryDark.background,
    borderRadius: 10,
  },
  profileMeta: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userName: {
    color: LuxuryDark.text,
    fontSize: 18,
    fontWeight: '800',
  },
  userCity: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    marginTop: 2,
    marginBottom: 6,
  },
  reputationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: Radius.xs,
    gap: 4,
  },
  ratingText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '700',
  },
  hangoutCountBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: Radius.xs,
  },
  hangoutCountText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '700',
  },
  bioText: {
    color: '#D1D5DB',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LuxuryDark.cardElevated,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    gap: 4,
  },
  badgeText: {
    color: '#C7D2FE',
    fontSize: 11,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    color: LuxuryDark.text,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
    marginBottom: 2,
  },
  sectionSub: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    marginBottom: Spacing.sm,
  },
  modesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modeActiveChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LuxuryDark.card,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: Radius.sm,
    borderWidth: 1,
    gap: 6,
  },
  modeEmoji: {
    fontSize: 13,
  },
  modeName: {
    fontSize: 12,
    fontWeight: '600',
  },
  interestsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestPill: {
    backgroundColor: LuxuryDark.card,
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  interestText: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  activitiesSection: {
    marginTop: Spacing.xs,
  },
  subTabRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: 12,
    marginBottom: Spacing.md,
  },
  subTab: {
    paddingBottom: 6,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeSubTab: {
    borderBottomColor: '#818CF8',
  },
  subTabText: {
    color: LuxuryDark.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  activeSubTabText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  emptyActivityBox: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.xl,
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  emptyActivityText: {
    color: LuxuryDark.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
});
