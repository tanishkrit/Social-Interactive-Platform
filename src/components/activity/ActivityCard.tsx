import React from 'react';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityListing } from '../../types/activity';
import { MODE_CONFIGS, LuxuryDark, Spacing, Radius } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

interface Props {
  activity: ActivityListing;
  onPress: () => void;
}

export const ActivityCard: React.FC<Props> = ({ activity, onPress }) => {
  const { savedActivityIds, joinedActivityIds, toggleSaveActivity, toggleJoinActivity } =
    useAppStore();

  const modeConfig = MODE_CONFIGS[activity.mode];
  const isSaved = savedActivityIds.includes(activity.id);
  const isJoined = joinedActivityIds.includes(activity.id);
  const spotsLeft = Math.max(0, activity.maxSpots - activity.attendeesCount);

  return (
    <Pressable
      style={({ pressed }) => [styles.cardContainer, pressed && styles.cardPressed]}
      onPress={onPress}>
      {/* Visual Cover Photo with Gradient Scrim */}
      <View style={styles.imageWrapper}>
        <Image
          source={{
            uri:
              activity.coverImage ||
              'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&auto=format&fit=crop&q=80',
          }}
          style={styles.coverImage}
        />
        <LinearGradient
          colors={['rgba(7, 8, 12, 0.2)', 'rgba(7, 8, 12, 0.5)', 'rgba(20, 23, 36, 0.98)']}
          style={styles.imageOverlay}
        />

        {/* Floating Top Elements: Mode Pill + Time + Bookmark */}
        <View style={styles.floatingTopBar}>
          <View style={[styles.modeGlassPill, { borderColor: modeConfig.accent }]}>
            <Text style={styles.modeEmoji}>{modeConfig.emoji}</Text>
            <Text style={[styles.modeLabel, { color: '#FFFFFF' }]}>
              {modeConfig.label}
            </Text>
          </View>

          <View style={styles.topRightRow}>
            <View style={styles.glassTimeChip}>
              <Ionicons name="time-outline" size={12} color="#E2E8F0" />
              <Text style={styles.glassTimeText}>{activity.dateDisplay} • {activity.timeDisplay}</Text>
            </View>

            <Pressable
              hitSlop={8}
              onPress={(e) => {
                e.stopPropagation?.();
                toggleSaveActivity(activity.id);
              }}
              style={styles.glassBookmarkBtn}>
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={16}
                color={isSaved ? modeConfig.accent : '#FFFFFF'}
              />
            </Pressable>
          </View>
        </View>

        {/* Floating Bottom on Photo: Spots Remaining Tag & Cost */}
        <View style={styles.floatingBottomRow}>
          <View style={styles.hostFloatingSnippet}>
            <Image source={{ uri: activity.host.avatar }} style={styles.hostPhotoAvatar} />
            <View>
              <View style={styles.hostNameInline}>
                <Text style={styles.hostPhotoName}>{activity.host.name}, {activity.host.age}</Text>
                {activity.host.isVerified && (
                  <Ionicons name="checkmark-circle" size={13} color="#00D2FF" />
                )}
              </View>
              <View style={styles.ratingTinyRow}>
                <Ionicons name="star" size={11} color="#FFD700" />
                <Text style={styles.ratingTinyText}>{activity.host.rating.toFixed(1)}</Text>
              </View>
            </View>
          </View>

          <View style={styles.statusBadgeRow}>
            {spotsLeft === 1 ? (
              <View style={styles.urgentSpotBadge}>
                <Ionicons name="flash" size={11} color="#FF2E63" />
                <Text style={styles.urgentSpotText}>1 SPOT LEFT</Text>
              </View>
            ) : spotsLeft > 1 ? (
              <View style={styles.availableSpotBadge}>
                <Text style={styles.availableSpotText}>{spotsLeft} SPOTS LEFT</Text>
              </View>
            ) : (
              <View style={styles.filledSpotBadge}>
                <Text style={styles.filledSpotText}>FULL</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Card Content Body */}
      <View style={styles.cardBody}>
        {/* Title */}
        <Text style={styles.titleText} numberOfLines={2}>
          {activity.title}
        </Text>

        {/* Venue & Distance */}
        <View style={styles.venueRow}>
          <Ionicons name="location-sharp" size={14} color={modeConfig.accent} />
          <Text style={styles.venueText} numberOfLines={1}>
            {activity.venue}
          </Text>
          <Text style={styles.dotSeparator}>•</Text>
          <Text style={styles.distanceText}>{activity.distanceKm} km</Text>
        </View>

        {/* Vibes Tags */}
        <View style={styles.vibesContainer}>
          {activity.vibes.map((vibe, idx) => (
            <View key={idx} style={styles.vibePill}>
              <Text style={styles.vibeText}>#{vibe}</Text>
            </View>
          ))}
          {activity.costType === 'free' && (
            <View style={[styles.vibePill, styles.freePill]}>
              <Text style={styles.freeText}>Free</Text>
            </View>
          )}
          {activity.costType === 'host_treats' && (
            <View style={[styles.vibePill, styles.treatPill]}>
              <Text style={styles.treatText}>Host Treats</Text>
            </View>
          )}
        </View>

        {/* Footer: Facepile of Attendees + Join CTA */}
        <View style={styles.footerRow}>
          {/* Attendees Facepile */}
          <View style={styles.facepileContainer}>
            <View style={styles.avatarsOverlap}>
              {(activity.attendeeAvatars || [activity.host.avatar]).slice(0, 3).map((uri, idx) => (
                <Image
                  key={idx}
                  source={{ uri }}
                  style={[styles.pileAvatar, { marginLeft: idx === 0 ? 0 : -10 }]}
                />
              ))}
            </View>
            <Text style={styles.goingCountText}>
              {activity.attendeesCount} {activity.attendeesCount === 1 ? 'person' : 'people'} going
            </Text>
          </View>

          {/* Join / I'm Down Button */}
          <Pressable
            style={({ pressed }) => [pressed && { opacity: 0.85 }]}
            onPress={(e) => {
              e.stopPropagation?.();
              toggleJoinActivity(activity.id);
            }}>
            {isJoined ? (
              <View style={styles.joinedButton}>
                <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                <Text style={styles.joinedButtonText}>Going</Text>
              </View>
            ) : (
              <LinearGradient
                colors={modeConfig.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.joinButtonGradient}>
                <Text style={styles.joinButtonText}>I'm Down</Text>
                <Ionicons name="arrow-forward" size={13} color="#FFFFFF" />
              </LinearGradient>
            )}
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.xl,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  imageWrapper: {
    height: 180,
    width: '100%',
    position: 'relative',
    backgroundColor: '#1E2333',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
  },
  floatingTopBar: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modeGlassPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 13, 20, 0.78)',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: Radius.full,
    borderWidth: 1,
    gap: 5,
  },
  modeEmoji: {
    fontSize: 12,
  },
  modeLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  topRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  glassTimeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 13, 20, 0.75)',
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 4,
  },
  glassTimeText: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '600',
  },
  glassBookmarkBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(11, 13, 20, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBottomRow: {
    position: 'absolute',
    bottom: 10,
    left: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hostFloatingSnippet: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hostPhotoAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  hostNameInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  hostPhotoName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  ratingTinyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingTinyText: {
    color: '#FFD700',
    fontSize: 11,
    fontWeight: '700',
  },
  statusBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  urgentSpotBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 46, 99, 0.25)',
    borderWidth: 1,
    borderColor: '#FF2E63',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: Radius.xs,
    gap: 4,
  },
  urgentSpotText: {
    color: '#FF2E63',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  availableSpotBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.5)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: Radius.xs,
  },
  availableSpotText: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  filledSpotBadge: {
    backgroundColor: 'rgba(100, 116, 139, 0.25)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: Radius.xs,
  },
  filledSpotText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '800',
  },
  cardBody: {
    padding: Spacing.lg,
    paddingTop: Spacing.md,
  },
  titleText: {
    color: LuxuryDark.text,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  venueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.md,
  },
  venueText: {
    color: LuxuryDark.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    flexShrink: 1,
  },
  dotSeparator: {
    color: LuxuryDark.textMuted,
    fontSize: 12,
  },
  distanceText: {
    color: LuxuryDark.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  vibesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: Spacing.md,
  },
  vibePill: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  vibeText: {
    color: LuxuryDark.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  freePill: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  freeText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
  },
  treatPill: {
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    borderColor: 'rgba(99, 102, 241, 0.4)',
  },
  treatText: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '800',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
  },
  facepileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatarsOverlap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pileAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: LuxuryDark.card,
  },
  goingCountText: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  joinButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: Radius.full,
    gap: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 3,
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  joinedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
    gap: 5,
  },
  joinedButtonText: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '700',
  },
});
