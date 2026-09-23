import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ActivityItem } from '../types/activity';
import { Colors } from '../theme/colors';
import { Spacing, Radii, Shadows } from '../theme';
import PremiumEmoji from './PremiumEmoji';

interface ActivityCardProps {
  activity: ActivityItem;
  onPress: () => void;
  onRsvp: () => void;
  onMessageHost: () => void;
  onPressHost?: () => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onPress,
  onRsvp,
  onMessageHost,
  onPressHost,
}) => {
  const modeConfig = Colors.modes[activity.mode];
  const isFull = activity.spotsAvailable === 0 && !activity.isRsvpd;

  const quota = activity.genderQuota;
  const maleCount = activity.participants.filter((p) => p.gender === 'Male').length;
  const femaleCount = activity.participants.filter((p) => p.gender === 'Female').length;
  const displayPrice = activity.pricing
    ? (activity.pricing.amountPerPerson && activity.pricing.amountPerPerson > 0)
      ? `${activity.pricing.currency || '$'}${activity.pricing.amountPerPerson}/person`
      : activity.pricing.type === 'Free'
      ? 'Free'
      : activity.pricing.type
    : activity.costSplit;

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={onPress}
      activeOpacity={0.93}
    >
      {/* Cover Image with Gradient */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: activity.coverImage }} style={styles.coverImage} resizeMode="cover" />
        <LinearGradient
          colors={['transparent', 'rgba(7, 8, 12, 0.4)', 'rgba(7, 8, 12, 0.95)']}
          style={StyleSheet.absoluteFill}
        />

        {/* Top Badges */}
        <View style={styles.topBadgesRow}>
          {/* Mode Badge */}
          <View
            style={[
              styles.modeBadge,
              {
                backgroundColor: modeConfig.soft,
                borderColor: modeConfig.primary,
              },
            ]}
          >
            <PremiumEmoji name={modeConfig.emoji} size={15} style={{ marginRight: 5 }} />
            <Text style={[styles.modeText, { color: modeConfig.primary }]}>
              {modeConfig.title}
            </Text>
          </View>

          {/* Time Badge */}
          <View style={styles.timeBadge}>
            <Ionicons name="time-outline" size={12} color="#E2E8F0" />
            <Text style={styles.timeText}>{activity.dateTime}</Text>
          </View>
        </View>

        {/* Bottom Image Overlay Info */}
        <View style={styles.imageBottomInfo}>
          <Text style={styles.title} numberOfLines={2}>
            {activity.title}
          </Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={13} color="#94A3B8" />
            <Text style={styles.locationText} numberOfLines={1}>
              {activity.location} • {activity.distanceKm} km away
            </Text>
          </View>
        </View>
      </View>

      {/* Card Body */}
      <View style={styles.body}>
        {/* Host & Reputation */}
        <View style={styles.hostRow}>
          <TouchableOpacity
            style={styles.hostProfile}
            onPress={onPressHost || onMessageHost}
            activeOpacity={0.8}
          >
            <Image source={{ uri: activity.host.avatar }} style={styles.hostAvatar} />
            <View style={styles.hostInfo}>
              <View style={styles.hostNameContainer}>
                <Text style={styles.hostName}>{activity.host.name}</Text>
                {activity.host.verified && (
                  <Ionicons name="checkmark-circle" size={14} color="#6366F1" style={{ marginLeft: 4 }} />
                )}
              </View>
              <Text style={styles.hostHandle}>@{activity.host.username}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#F59E0B" />
            <Text style={styles.ratingText}>{activity.host.rating.toFixed(1)}</Text>
            <Text style={styles.hangoutsCount}>({activity.host.hangoutsCompleted})</Text>
          </View>
        </View>

        {/* Tags Row */}
        <View style={styles.tagsRow}>
          {activity.status === 'completed' && (
            <View style={[styles.tagBadge, styles.completedBadge]}>
              <Text style={styles.completedText}>COMPLETED</Text>
            </View>
          )}
          {activity.status === 'ongoing' && (
            <View style={[styles.tagBadge, styles.liveBadge]}>
              <Text style={styles.liveText}>● LIVE NOW</Text>
            </View>
          )}

          {quota?.enabled ? (
            <View style={[styles.tagBadge, styles.quotaBadge]}>
              <Text style={styles.quotaText}>
                👦 {maleCount}/{quota.maleSpots || 0} • 👧 {femaleCount}/{quota.femaleSpots || 0}
              </Text>
            </View>
          ) : quota ? (
            <View style={[styles.tagBadge, styles.quotaBadge]}>
              <Text style={styles.quotaText}>👥 Open Ratio</Text>
            </View>
          ) : null}

          <View style={[styles.tagBadge, styles.costBadge]}>
            <Text style={styles.costText}>{displayPrice}</Text>
          </View>

          {activity.tags.slice(0, 2).map((tag, idx) => (
            <View key={idx} style={styles.tagBadge}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>

        {/* Bottom Actions Row: Participants & RSVP */}
        <View style={styles.bottomRow}>
          {/* Participants Avatar Stack */}
          <View style={styles.participantsContainer}>
            <View style={styles.avatarStack}>
              {activity.participants.slice(0, 3).map((p, idx) => (
                <Image
                  key={p.id}
                  source={{ uri: p.avatar }}
                  style={[
                    styles.stackedAvatar,
                    { marginLeft: idx === 0 ? 0 : -10, zIndex: 10 - idx },
                  ]}
                />
              ))}
            </View>
            <Text style={styles.spotsCountText}>
              {activity.spotsAvailable > 0
                ? `${activity.spotsAvailable} spot${activity.spotsAvailable > 1 ? 's' : ''} left`
                : 'Squad Full'}
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.messageHostBtn}
              onPress={onMessageHost}
              activeOpacity={0.8}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={18} color="#94A3B8" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.rsvpButton,
                activity.isRsvpd
                  ? styles.rsvpButtonActive
                  : isFull
                  ? styles.rsvpButtonDisabled
                  : { backgroundColor: modeConfig.primary },
              ]}
              onPress={onRsvp}
              disabled={isFull}
              activeOpacity={0.85}
            >
              <Text style={styles.rsvpButtonText}>
                {activity.isRsvpd ? "✓ You're Down" : isFull ? 'Full' : "I'm Down"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#141724',
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: Spacing.xl,
    ...Shadows.card,
  },
  imageContainer: {
    height: 190,
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  topBadgesRow: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  modeEmoji: {
    fontSize: 12,
    marginRight: 4,
  },
  modeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  timeText: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },
  imageBottomInfo: {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.lg,
    right: Spacing.lg,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 22,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    color: '#94A3B8',
    fontSize: 12,
    marginLeft: 4,
  },
  body: {
    padding: Spacing.lg,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  hostProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hostAvatar: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    borderWidth: 1.5,
    borderColor: '#6366F1',
  },
  hostInfo: {
    marginLeft: 10,
  },
  hostNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hostName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  hostHandle: {
    color: '#6366F1',
    fontSize: 12,
    fontWeight: '600',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2338',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  hangoutsCount: {
    color: '#64748B',
    fontSize: 11,
    marginLeft: 3,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: Spacing.lg,
  },
  tagBadge: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.sm,
  },
  tagText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '500',
  },
  costBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  costText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '600',
  },
  quotaBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
  },
  quotaText: {
    color: '#A5B4FC',
    fontSize: 11,
    fontWeight: '600',
  },
  completedBadge: {
    backgroundColor: 'rgba(100, 116, 139, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.3)',
  },
  completedText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  liveBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
  },
  liveText: {
    color: '#EF4444',
    fontSize: 10,
    fontWeight: '700',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
  },
  participantsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  stackedAvatar: {
    width: 26,
    height: 26,
    borderRadius: Radii.full,
    borderWidth: 2,
    borderColor: '#141724',
  },
  spotsCountText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  messageHostBtn: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    backgroundColor: '#1E2338',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  rsvpButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rsvpButtonActive: {
    backgroundColor: '#10B981',
  },
  rsvpButtonDisabled: {
    backgroundColor: '#334155',
  },
  rsvpButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
