import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useChatStore } from '../../store/useChatStore';
import { Colors } from '../../theme/colors';
import { Radii, Spacing } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';
import { HostReviewModal } from '../../components/HostReviewModal';
import { HangoutTermsModal } from '../../components/HangoutTermsModal';

const { width } = Dimensions.get('window');

export default function ActivityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const activity = useAppStore((s) => s.activities.find((a) => a.id === id));
  const toggleRsvp = useAppStore((s) => s.toggleRsvp);
  const submitHangoutReviews = useAppStore((s) => s.submitHangoutReviews);
  const currentUser = useAuthStore((s) => s.user);

  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  const [termsModalVisible, setTermsModalVisible] = useState(false);

  if (!activity) {
    return (
      <View style={styles.notFoundContainer}>
        <Ionicons name="alert-circle-outline" size={48} color="#64748B" />
        <Text style={styles.notFoundTitle}>Hangout Not Found</Text>
        <TouchableOpacity style={styles.backBtnText} onPress={() => router.back()}>
          <Text style={{ color: '#6366F1', fontWeight: '700' }}>← Return to feed</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const modeConfig = Colors.modes[activity.mode] || Colors.modes.sports;
  const isHost =
    activity.host.id === currentUser?.id ||
    activity.host.username === currentUser?.username;
  const isRsvpd = !!activity.isRsvpd;

  // Gender counts
  const currentMales = activity.participants.filter(
    (p) => (p.gender || 'Male').toLowerCase() === 'male'
  ).length;
  const currentFemales = activity.participants.filter(
    (p) => (p.gender || '').toLowerCase() === 'female'
  ).length;

  const quota = activity.genderQuota;
  const maleMax = quota?.maleSpots || Math.floor(activity.spotsTotal / 2);
  const femaleMax = quota?.femaleSpots || Math.ceil(activity.spotsTotal / 2);

  const userGender = currentUser?.gender || 'Male';
  const isMaleFull = quota?.enabled && currentMales >= maleMax;
  const isFemaleFull = quota?.enabled && currentFemales >= femaleMax;
  const isGenderFull =
    !isRsvpd &&
    quota?.enabled &&
    ((userGender === 'Male' && isMaleFull) || (userGender === 'Female' && isFemaleFull));

  const handleJoinLeave = () => {
    if (isRsvpd) {
      Alert.alert(
        'Leave Squad',
        'Are you sure you want to leave this hangout? Your spot will be released to other companions.',
        [
          { text: 'Stay in Squad', style: 'cancel' },
          {
            text: 'Leave Hangout',
            style: 'destructive',
            onPress: () => {
              const res = toggleRsvp(activity.id);
              Alert.alert('Notice', res.message);
            },
          },
        ]
      );
    } else {
      // Must agree to Terms & Conditions before joining
      setTermsModalVisible(true);
    }
  };

  const handleConfirmTermsAndJoin = () => {
    setTermsModalVisible(false);
    const res = toggleRsvp(activity.id);
    Alert.alert(
      res.success ? "🎉 You're Down!" : 'Notice',
      res.message || 'You have successfully joined the squad.'
    );
  };

  const handleOpenChat = () => {
    const roomId = useChatStore.getState().joinSquadRoom(activity);
    router.push(`/chat/${roomId}` as any);
  };

  const handleMessageHost = () => {
    const roomId = useChatStore.getState().startDirectChat({
      id: activity.host.id,
      name: activity.host.name,
      username: activity.host.username,
      avatar: activity.host.avatar,
    });
    router.push(`/chat/${roomId}` as any);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: activity.coverImage }} style={styles.coverImage} />
          <LinearGradient
            colors={['rgba(7,8,12,0.4)', 'rgba(7,8,12,0.7)', '#07080C']}
            style={styles.gradientOverlay}
          />

          {/* Top Bar Navigation */}
          <View style={styles.topNavRow}>
            <TouchableOpacity style={styles.navCircleBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.topRightActions}>
              <View
                style={[
                  styles.modeBadge,
                  { backgroundColor: modeConfig.soft, borderColor: modeConfig.primary },
                ]}
              >
                <PremiumEmoji name={modeConfig.emoji} size={15} style={{ marginRight: 5 }} />
                <Text style={[styles.modeText, { color: modeConfig.primary }]}>
                  {modeConfig.title}
                </Text>
              </View>
            </View>
          </View>

          {/* Title & Host quick view */}
          <View style={styles.heroBottomText}>
            <Text style={styles.title}>{activity.title}</Text>
            <View style={styles.statusRow}>
              <View
                style={[
                  styles.statusPill,
                  activity.status === 'completed'
                    ? { backgroundColor: 'rgba(16, 185, 129, 0.2)', borderColor: '#10B981' }
                    : { backgroundColor: 'rgba(99, 102, 241, 0.2)', borderColor: '#6366F1' },
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        activity.status === 'completed' ? '#10B981' : '#6366F1',
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    {
                      color:
                        activity.status === 'completed' ? '#10B981' : '#A5B4FC',
                    },
                  ]}
                >
                  {activity.status === 'completed'
                    ? 'COMPLETED'
                    : activity.status === 'ongoing'
                    ? 'IN PROGRESS / REVIEW READY'
                    : 'UPCOMING HANGOUT'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* 1. Timing & Duration Card */}
          <View style={styles.cardSection}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="time" size={18} color="#6366F1" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>DATE & TIMING</Text>
            </View>
            <View style={styles.timingMainRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.timingPrimary}>{activity.dateTime}</Text>
                {activity.endTime && (
                  <Text style={styles.timingSecondary}>Until {activity.endTime}</Text>
                )}
              </View>
              {activity.duration && (
                <View style={styles.durationBadge}>
                  <Text style={styles.durationBadgeText}>{activity.duration}</Text>
                </View>
              )}
            </View>
          </View>

          {/* 2. Venue & Exact Address Card */}
          <View style={styles.cardSection}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="location" size={18} color="#EF4444" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>LOCATION & VENUE</Text>
            </View>
            <Text style={styles.venueName}>{activity.venueName || activity.location}</Text>
            <Text style={styles.venueAddress}>
              {activity.address || `${activity.location}, Downtown Metro`}
            </Text>
            <View style={styles.distanceRow}>
              <Ionicons name="navigate-circle" size={15} color="#94A3B8" style={{ marginRight: 4 }} />
              <Text style={styles.distanceText}>{activity.distanceKm} km away from your location</Text>
            </View>
          </View>

          {/* 3. Cost & Pricing Breakdown */}
          <View style={styles.cardSection}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="cash" size={18} color="#10B981" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>PRICING & COST TERMS</Text>
            </View>
            <View style={styles.pricingRow}>
              <View>
                <Text style={styles.priceBig}>
                  {activity.pricing?.amountPerPerson && activity.pricing.amountPerPerson > 0
                    ? `$${activity.pricing.amountPerPerson} / person`
                    : activity.costSplit}
                </Text>
                <Text style={styles.pricePolicy}>Payment Policy: {activity.costSplit}</Text>
              </View>
              <View style={styles.costSplitTag}>
                <Text style={styles.costSplitTagText}>{activity.costSplit.toUpperCase()}</Text>
              </View>
            </View>
            {activity.pricing?.details ? (
              <View style={styles.pricingDetailsBox}>
                <Ionicons name="information-circle" size={15} color="#94A3B8" style={{ marginRight: 5 }} />
                <Text style={styles.pricingDetailsText}>{activity.pricing.details}</Text>
              </View>
            ) : null}
          </View>

          {/* 4. Total Spots & Gender Allocation Meter */}
          <View style={styles.cardSection}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="people" size={18} color="#A855F7" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>SPOTS & GENDER RATIO</Text>
            </View>

            <View style={styles.spotsOverviewRow}>
              <Text style={styles.spotsTotalText}>
                {activity.spotsTotal} Total Spots
              </Text>
              <Text style={styles.spotsLeftText}>
                {activity.spotsAvailable > 0
                  ? `${activity.spotsAvailable} spot${activity.spotsAvailable > 1 ? 's' : ''} left`
                  : 'Squad Full'}
              </Text>
            </View>

            {quota?.enabled ? (
              <View style={styles.genderQuotasContainer}>
                {/* Boys Spots Meter */}
                <View style={styles.genderQuotaItem}>
                  <View style={styles.quotaTitleRow}>
                    <Text style={styles.quotaEmoji}>👦 Boys / Men</Text>
                    <Text style={styles.quotaCount}>
                      {currentMales} / {maleMax} {currentMales >= maleMax ? '(FULL)' : ''}
                    </Text>
                  </View>
                  <View style={styles.progressBarTrack}>
                    <View
                      style={[
                        styles.progressBarFill,
                        {
                          width: `${Math.min(100, (currentMales / maleMax) * 100)}%`,
                          backgroundColor: '#38BDF8',
                        },
                      ]}
                    />
                  </View>
                </View>

                {/* Girls Spots Meter */}
                <View style={styles.genderQuotaItem}>
                  <View style={styles.quotaTitleRow}>
                    <Text style={styles.quotaEmoji}>👧 Girls / Women</Text>
                    <Text style={styles.quotaCount}>
                      {currentFemales} / {femaleMax} {currentFemales >= femaleMax ? '(FULL)' : ''}
                    </Text>
                  </View>
                  <View style={styles.progressBarTrack}>
                    <View
                      style={[
                        styles.progressBarFill,
                        {
                          width: `${Math.min(100, (currentFemales / femaleMax) * 100)}%`,
                          backgroundColor: '#FF2E63',
                        },
                      ]}
                    />
                  </View>
                </View>
              </View>
            ) : (
              <View style={styles.openQuotaBox}>
                <Text style={styles.openQuotaText}>
                  🌐 Open Hangout: Anyone can join regardless of gender.
                </Text>
              </View>
            )}
          </View>

          {/* 5. Attendees & Participant List with Genders */}
          <View style={styles.cardSection}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="checkmark-done-circle" size={18} color="#10B981" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>ATTENDING COMPANIONS ({activity.participants.length})</Text>
            </View>

            <View style={styles.participantsList}>
              {activity.participants.map((p) => {
                return (
                  <View key={p.id} style={styles.attendeeItem}>
                    <Image source={{ uri: p.avatar }} style={styles.attendeeAvatar} />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.attendeeName}>{p.name}</Text>
                        {p.isHost && (
                          <View style={styles.hostBadge}>
                            <Text style={styles.hostBadgeText}>HOST</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.attendeeHandle}>@{p.username}</Text>

                      {/* If review was recorded */}
                      {p.attended !== undefined && p.attended !== null && (
                        <View style={styles.attendanceCheckResult}>
                          <Text
                            style={[
                              styles.attendanceResultText,
                              p.attended ? { color: '#10B981' } : { color: '#EF4444' },
                            ]}
                          >
                            {p.attended ? '✓ Showed Up' : '✗ No-Show (Ghosted)'}
                          </Text>
                          {p.review?.rating ? (
                            <Text style={styles.attendeeRating}> • ⭐ {p.review.rating}.0</Text>
                          ) : null}
                        </View>
                      )}
                    </View>

                    {/* Gender badge */}
                    <View
                      style={[
                        styles.genderChip,
                        (p.gender || 'Male').toLowerCase() === 'female'
                          ? styles.genderChipFemale
                          : styles.genderChipMale,
                      ]}
                    >
                      <Text
                        style={[
                          styles.genderChipText,
                          (p.gender || 'Male').toLowerCase() === 'female'
                            ? { color: '#FF6B8B' }
                            : { color: '#38BDF8' },
                        ]}
                      >
                        {(p.gender || 'Male').toLowerCase() === 'female' ? '👧 Girl' : '👦 Boy'}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>

          {/* 6. Host Profile & Reputation Card */}
          <View style={styles.cardSection}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="person-circle" size={18} color="#6366F1" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>ABOUT THE HOST</Text>
            </View>
            <View style={styles.hostCard}>
              <Image source={{ uri: activity.host.avatar }} style={styles.hostAvatarBig} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.hostNameBig}>{activity.host.name}</Text>
                  {activity.host.verified && (
                    <Ionicons name="checkmark-circle" size={16} color="#6366F1" style={{ marginLeft: 4 }} />
                  )}
                </View>
                <Text style={styles.hostHandleBig}>@{activity.host.username}</Text>
                <View style={styles.hostRepRow}>
                  <Ionicons name="star" size={14} color="#F59E0B" />
                  <Text style={styles.hostRatingText}>{activity.host.rating.toFixed(1)}</Text>
                  <Text style={styles.hostHangoutsCount}>
                    ({activity.host.hangoutsCompleted} hangouts hosted)
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.hostChatBtn}
                onPress={handleMessageHost}
                activeOpacity={0.8}
              >
                <Ionicons name="chatbubble-ellipses" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            <Text style={styles.hostBio}>"{activity.host.bio}"</Text>
          </View>

          {/* 7. Description & Vibe tags */}
          <View style={styles.cardSection}>
            <View style={styles.sectionHeaderRow}>
              <Ionicons name="sparkles" size={18} color="#FFD600" style={{ marginRight: 6 }} />
              <Text style={styles.sectionTitle}>THE PLAN & VIBES</Text>
            </View>
            <Text style={styles.descText}>{activity.description}</Text>
            <View style={styles.tagsCloud}>
              {activity.tags.map((t, idx) => (
                <View key={idx} style={styles.tagPill}>
                  <Text style={styles.tagPillText}>#{t}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* 8. Host Action Button: Check-in & Review Hangout */}
          {isHost && (
            <View style={styles.hostAdminBox}>
              <View style={styles.hostAdminHeader}>
                <Ionicons name="shield-checkmark" size={18} color="#10B981" style={{ marginRight: 6 }} />
                <Text style={styles.hostAdminTitle}>HOST MANAGEMENT & ATTENDANCE</Text>
              </View>
              <Text style={styles.hostAdminDesc}>
                Conclude this hangout when it ends, verify which companions showed up, and leave ratings & feedback.
              </Text>
              <TouchableOpacity
                style={styles.reviewLaunchBtn}
                onPress={() => setReviewModalVisible(true)}
                activeOpacity={0.85}
              >
                <PremiumEmoji name="custom_clubbing" size={20} style={{ marginRight: 8 }} />
                <Text style={styles.reviewLaunchBtnText}>
                  Check-in Attendance & Review Companions
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={{ height: 110 }} />
        </View>
      </ScrollView>

      {/* Floating Bottom Action Bar */}
      <View style={styles.bottomFloatingBar}>
        {/* Squad Chat Button */}
        <TouchableOpacity style={styles.squadChatBtn} onPress={handleOpenChat} activeOpacity={0.8}>
          <Ionicons name="chatbubbles" size={20} color="#FFFFFF" />
        </TouchableOpacity>

        {/* RSVP Join / Leave Button */}
        <TouchableOpacity
          style={[
            styles.rsvpMainBtn,
            isRsvpd
              ? styles.rsvpBtnJoined
              : isGenderFull
              ? styles.rsvpBtnDisabled
              : { backgroundColor: modeConfig.primary },
          ]}
          onPress={handleJoinLeave}
          disabled={isGenderFull}
          activeOpacity={0.85}
        >
          <Text style={styles.rsvpMainBtnText}>
            {isRsvpd
              ? "✓ You're Attending (Leave)"
              : isGenderFull
              ? `Gender Quota Full (${userGender === 'Male' ? 'Boys' : 'Girls'})`
              : "I'm Down (Join Hangout)"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Terms & Conditions Commitment Modal */}
      <HangoutTermsModal
        visible={termsModalVisible}
        activity={activity}
        onClose={() => setTermsModalVisible(false)}
        onConfirm={handleConfirmTermsAndJoin}
      />

      {/* Host Review Modal */}
      <HostReviewModal
        visible={reviewModalVisible}
        activity={activity}
        onClose={() => setReviewModalVisible(false)}
        onSubmit={(reviews) => {
          submitHangoutReviews(activity.id, reviews);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  notFoundContainer: {
    flex: 1,
    backgroundColor: '#07080C',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  notFoundTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 12,
    marginBottom: 8,
  },
  backBtnText: {
    padding: 10,
  },
  heroContainer: {
    width: '100%',
    height: 320,
    position: 'relative',
    justifyContent: 'space-between',
  },
  coverImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFill,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 56 : 48,
  },
  navCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(7, 8, 12, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  modeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  heroBottomText: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 30,
    marginBottom: 8,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  body: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    gap: 12,
  },
  cardSection: {
    backgroundColor: '#121524',
    borderRadius: Radii.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  timingMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timingPrimary: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  timingSecondary: {
    color: '#CBD5E1',
    fontSize: 13,
    marginTop: 2,
  },
  durationBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.4)',
  },
  durationBadgeText: {
    color: '#A5B4FC',
    fontSize: 11,
    fontWeight: '700',
  },
  venueName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  venueAddress: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 6,
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distanceText: {
    color: '#CBD5E1',
    fontSize: 12,
  },
  pricingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceBig: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  pricePolicy: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  costSplitTag: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.35)',
  },
  costSplitTagText: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  pricingDetailsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: Radii.sm,
    padding: 8,
    marginTop: 10,
  },
  pricingDetailsText: {
    color: '#CBD5E1',
    fontSize: 12,
    flex: 1,
  },
  spotsOverviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  spotsTotalText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  spotsLeftText: {
    color: '#A5B4FC',
    fontSize: 13,
    fontWeight: '700',
  },
  genderQuotasContainer: {
    gap: 10,
  },
  genderQuotaItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: Radii.md,
    padding: 10,
  },
  quotaTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  quotaEmoji: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  quotaCount: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '800',
  },
  progressBarTrack: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  openQuotaBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 10,
    borderRadius: Radii.md,
  },
  openQuotaText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  participantsList: {
    gap: 10,
  },
  attendeeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 10,
    borderRadius: Radii.md,
  },
  attendeeAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  attendeeName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  hostBadge: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radii.sm,
    marginLeft: 6,
  },
  hostBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },
  attendeeHandle: {
    color: '#94A3B8',
    fontSize: 11,
  },
  attendanceCheckResult: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  attendanceResultText: {
    fontSize: 11,
    fontWeight: '700',
  },
  attendeeRating: {
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '700',
  },
  genderChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  genderChipMale: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderColor: 'rgba(56, 189, 248, 0.4)',
  },
  genderChipFemale: {
    backgroundColor: 'rgba(255, 46, 99, 0.15)',
    borderColor: 'rgba(255, 46, 99, 0.4)',
  },
  genderChipText: {
    fontSize: 11,
    fontWeight: '800',
  },
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  hostAvatarBig: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: '#6366F1',
  },
  hostNameBig: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  hostHandleBig: {
    color: '#94A3B8',
    fontSize: 12,
  },
  hostRepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  hostRatingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 4,
  },
  hostHangoutsCount: {
    color: '#64748B',
    fontSize: 11,
    marginLeft: 4,
  },
  hostChatBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostBio: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 18,
    fontStyle: 'italic',
  },
  descText: {
    color: '#F1F5F9',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  tagsCloud: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.sm,
  },
  tagPillText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  hostAdminBox: {
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderRadius: Radii.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  hostAdminHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  hostAdminTitle: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  hostAdminDesc: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
  },
  reviewLaunchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 12,
    borderRadius: Radii.full,
    shadowColor: '#10B981',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  reviewLaunchBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  bottomFloatingBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 34 : 22,
    backgroundColor: 'rgba(7, 8, 12, 0.96)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    gap: 12,
  },
  squadChatBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E2338',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  rsvpMainBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  rsvpBtnJoined: {
    backgroundColor: '#10B981',
  },
  rsvpBtnDisabled: {
    backgroundColor: '#334155',
  },
  rsvpMainBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
