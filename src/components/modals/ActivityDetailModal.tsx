import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { MODE_CONFIGS, LuxuryDark, Spacing, Radius } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

export const ActivityDetailModal: React.FC = () => {
  const {
    activeDetailActivity,
    closeDetail,
    joinedActivityIds,
    savedActivityIds,
    toggleJoinActivity,
    toggleSaveActivity,
  } = useAppStore();

  if (!activeDetailActivity) return null;

  const modeConfig = MODE_CONFIGS[activeDetailActivity.mode];
  const isJoined = joinedActivityIds.includes(activeDetailActivity.id);
  const isSaved = savedActivityIds.includes(activeDetailActivity.id);
  const spotsRemaining = Math.max(
    0,
    activeDetailActivity.maxSpots - activeDetailActivity.attendeesCount
  );

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={!!activeDetailActivity}
      onRequestClose={closeDetail}>
      <View style={styles.modalOverlay}>
        <View style={styles.sheetContainer}>
          {/* Handle bar */}
          <View style={styles.handleBar} />

          {/* Close & Bookmark Header */}
          <View style={styles.headerBar}>
            <Pressable style={styles.circleButton} onPress={closeDetail}>
              <Ionicons name="close" size={20} color="#FFFFFF" />
            </Pressable>

            <View style={styles.headerRightActions}>
              <Pressable
                style={styles.circleButton}
                onPress={() => toggleSaveActivity(activeDetailActivity.id)}>
                <Ionicons
                  name={isSaved ? 'bookmark' : 'bookmark-outline'}
                  size={18}
                  color={isSaved ? modeConfig.accent : '#FFFFFF'}
                />
              </Pressable>
            </View>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {/* Mode & Time Badges */}
            <View style={styles.badgeRow}>
              <View
                style={[
                  styles.modeBadge,
                  { backgroundColor: modeConfig.badgeBg, borderColor: modeConfig.accent },
                ]}>
                <Text style={styles.modeEmoji}>{modeConfig.emoji}</Text>
                <Text style={[styles.modeLabel, { color: modeConfig.accent }]}>
                  {modeConfig.label}
                </Text>
              </View>

              <View style={styles.scheduleBadge}>
                <Ionicons name="calendar-outline" size={13} color="#00D2FF" />
                <Text style={styles.scheduleText}>
                  {activeDetailActivity.dateDisplay} @ {activeDetailActivity.timeDisplay}
                </Text>
              </View>
            </View>

            {/* Title */}
            <Text style={styles.titleText}>{activeDetailActivity.title}</Text>

            {/* Venue & Location Card */}
            <View style={styles.locationCard}>
              <View style={[styles.locationIconBox, { backgroundColor: modeConfig.badgeBg }]}>
                <Ionicons name="location" size={20} color={modeConfig.accent} />
              </View>
              <View style={styles.locationDetails}>
                <Text style={styles.venueTitle}>{activeDetailActivity.venue}</Text>
                <Text style={styles.venueSubtitle}>
                  {activeDetailActivity.city} • {activeDetailActivity.distanceKm} km away
                </Text>
              </View>
            </View>

            {/* Description */}
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeading}>About The Hangout</Text>
              <Text style={styles.descriptionText}>{activeDetailActivity.description}</Text>
            </View>

            {/* Vibe Tags */}
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeading}>Vibes & Energy</Text>
              <View style={styles.vibesWrap}>
                {activeDetailActivity.vibes.map((v, i) => (
                  <View key={i} style={styles.vibeTag}>
                    <Text style={styles.vibeTagText}>#{v}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Host Section */}
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeading}>Host</Text>
              <View style={styles.hostCard}>
                <Image source={{ uri: activeDetailActivity.host.avatar }} style={styles.hostImage} />
                <View style={styles.hostMeta}>
                  <View style={styles.hostNameRow}>
                    <Text style={styles.hostNameLarge}>
                      {activeDetailActivity.host.name}, {activeDetailActivity.host.age}
                    </Text>
                    {activeDetailActivity.host.isVerified && (
                      <Ionicons name="shield-checkmark" size={15} color="#00D2FF" />
                    )}
                  </View>
                  <Text style={styles.hostBio}>{activeDetailActivity.host.bio}</Text>
                  <View style={styles.hostStatsRow}>
                    <View style={styles.statPill}>
                      <Ionicons name="star" size={12} color="#FFD700" />
                      <Text style={styles.statText}>
                        {activeDetailActivity.host.rating.toFixed(2)} Rating
                      </Text>
                    </View>
                    <View style={styles.statPill}>
                      <Ionicons name="flash" size={12} color="#10B981" />
                      <Text style={styles.statText}>
                        {activeDetailActivity.host.completedHangouts} Hangouts
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* Capacity & Split Info */}
            <View style={styles.infoRow}>
              <View style={styles.infoCol}>
                <Text style={styles.infoColLabel}>Attendance</Text>
                <Text style={styles.infoColValue}>
                  {activeDetailActivity.attendeesCount} / {activeDetailActivity.maxSpots} People
                </Text>
                <Text style={styles.infoColSub}>
                  {spotsRemaining > 0 ? `${spotsRemaining} spots available` : 'Full capacity'}
                </Text>
              </View>

              <View style={styles.infoCol}>
                <Text style={styles.infoColLabel}>Expense Plan</Text>
                <Text style={styles.infoColValue}>
                  {activeDetailActivity.costType === 'free'
                    ? '100% Free'
                    : activeDetailActivity.costType === 'host_treats'
                    ? 'Host Treats'
                    : 'Split Equally'}
                </Text>
                <Text style={styles.infoColSub}>Fair & transparent</Text>
              </View>
            </View>

            <View style={{ height: 100 }} />
          </ScrollView>

          {/* Floating Bottom CTA */}
          <View style={styles.bottomBar}>
            <Pressable
              style={({ pressed }) => [styles.ctaPressable, pressed && { opacity: 0.9 }]}
              onPress={() => toggleJoinActivity(activeDetailActivity.id)}>
              <LinearGradient
                colors={isJoined ? ['#059669', '#10B981'] : modeConfig.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.ctaGradient}>
                <Ionicons
                  name={isJoined ? 'checkmark-circle' : 'send'}
                  size={18}
                  color="#FFFFFF"
                />
                <Text style={styles.ctaText}>
                  {isJoined ? 'Joined! You Are On The Guestlist' : "I'm Down • Request To Join"}
                </Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: LuxuryDark.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '90%',
    minHeight: '65%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignSelf: 'center',
    marginTop: 10,
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  circleButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: LuxuryDark.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRightActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: Radius.xs,
    borderWidth: 1,
    gap: 5,
  },
  modeEmoji: {
    fontSize: 13,
  },
  modeLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  scheduleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 210, 255, 0.12)',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: Radius.xs,
    gap: 5,
  },
  scheduleText: {
    color: '#00D2FF',
    fontSize: 12,
    fontWeight: '600',
  },
  titleText: {
    color: LuxuryDark.text,
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
    letterSpacing: -0.5,
    marginBottom: Spacing.md,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    gap: 12,
  },
  locationIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationDetails: {
    flex: 1,
  },
  venueTitle: {
    color: LuxuryDark.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  venueSubtitle: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  sectionBox: {
    marginBottom: Spacing.lg,
  },
  sectionHeading: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  descriptionText: {
    color: '#D1D5DB',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
  },
  vibesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  vibeTag: {
    backgroundColor: LuxuryDark.cardElevated,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  vibeTagText: {
    color: '#E5E7EB',
    fontSize: 13,
    fontWeight: '500',
  },
  hostCard: {
    flexDirection: 'row',
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    gap: 12,
  },
  hostImage: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  hostMeta: {
    flex: 1,
  },
  hostNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
  },
  hostNameLarge: {
    color: LuxuryDark.text,
    fontSize: 16,
    fontWeight: '700',
  },
  hostBio: {
    color: LuxuryDark.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  hostStatsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LuxuryDark.cardElevated,
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: Radius.xs,
    gap: 4,
  },
  statText: {
    color: LuxuryDark.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  infoCol: {
    flex: 1,
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  infoColLabel: {
    color: LuxuryDark.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  infoColValue: {
    color: LuxuryDark.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  infoColSub: {
    color: LuxuryDark.textMuted,
    fontSize: 11,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    backgroundColor: 'rgba(7, 8, 12, 0.95)',
    borderTopWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  ctaPressable: {
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
