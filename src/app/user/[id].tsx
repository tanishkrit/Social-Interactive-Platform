import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { getUserByIdOrUsername } from '../../data/seedUsers';
import { useAuthStore } from '../../store/useAuthStore';
import { useChatStore } from '../../store/useChatStore';
import { Colors } from '../../theme/colors';
import { Spacing, Radii, Shadows } from '../../theme';
import { PhotoItem } from '../../types/user';
import PremiumEmoji from '../../components/PremiumEmoji';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHOTO_HEIGHT = 440;

export default function UserProfileScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const currentAuthUser = useAuthStore((s) => s.user);
  const startDirectChat = useChatStore((s) => s.startDirectChat);

  // Resolve user: either current logged-in user or from seed database
  const isMe =
    Boolean(currentAuthUser && id && (
      currentAuthUser.id.toLowerCase() === id.toLowerCase() ||
      currentAuthUser.username.toLowerCase() === id.toLowerCase().replace(/^@/, '')
    ));

  const profile = isMe
    ? currentAuthUser
    : id
    ? getUserByIdOrUsername(id)
    : null;

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [inviteSent, setInviteSent] = useState(false);

  if (!profile) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.notFoundContainer}>
          <TouchableOpacity onPress={() => router.back()} style={styles.floatingBackBtn}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <Ionicons name="person-outline" size={64} color="#475569" />
          <Text style={styles.notFoundTitle}>Profile Not Found</Text>
          <Text style={styles.notFoundSubtitle}>
            The user "{id}" could not be located on DT radar.
          </Text>
          <TouchableOpacity style={styles.returnBtn} onPress={() => router.back()}>
            <Text style={styles.returnBtnText}>Return Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Ensure we have an array of captioned photos
  const photoDeck: PhotoItem[] =
    profile.photosWithCaptions && profile.photosWithCaptions.length > 0
      ? profile.photosWithCaptions
      : (profile.photos || [profile.avatar]).map((url, i) => ({
          id: `p-${i}`,
          url,
          caption: i === 0 ? 'Living in the moment ⚡' : 'Exploring the vibe around town',
        }));

  const currentPhoto = photoDeck[activePhotoIndex] || photoDeck[0];

  const handleNextPhoto = () => {
    if (activePhotoIndex < photoDeck.length - 1) {
      setActivePhotoIndex(activePhotoIndex + 1);
    } else {
      setActivePhotoIndex(0); // Loop back
    }
  };

  const handlePrevPhoto = () => {
    if (activePhotoIndex > 0) {
      setActivePhotoIndex(activePhotoIndex - 1);
    } else {
      setActivePhotoIndex(photoDeck.length - 1);
    }
  };

  const handleMessage = () => {
    if (isMe) {
      router.push('/profile/edit' as any);
      return;
    }
    const roomId = startDirectChat({
      id: profile.id,
      name: profile.name,
      username: profile.username,
      avatar: profile.avatar,
    });
    router.push({
      pathname: '/chat/[id]' as any,
      params: { id: roomId },
    });
  };

  const handleSendInvite = () => {
    if (inviteSent) return;
    setInviteSent(true);
    Alert.alert(
      'Hangout Invitation Sent! ⚡',
      `You invited @${profile.username} to connect. We will notify you as soon as they respond!`,
      [{ text: 'Awesome', style: 'default' }]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} bounces={false}>
        {/* PHOTO CAROUSEL HERO */}
        <View style={styles.photoContainer}>
          <Image
            source={{ uri: currentPhoto.url }}
            style={styles.heroImage}
            resizeMode="cover"
          />

          {/* Vignette gradients */}
          <LinearGradient
            colors={['rgba(7, 8, 12, 0.85)', 'transparent', 'rgba(7, 8, 12, 0.95)']}
            style={StyleSheet.absoluteFill}
          />

          {/* Story Progress Indicators */}
          <View style={styles.storyProgressRow}>
            {photoDeck.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.storyProgressTrack,
                  idx === activePhotoIndex && styles.storyProgressTrackActive,
                  idx < activePhotoIndex && styles.storyProgressTrackSeen,
                ]}
              />
            ))}
          </View>

          {/* Top Bar Floating Over Photo */}
          <View style={styles.floatingTopBar}>
            <TouchableOpacity onPress={() => router.back()} style={styles.iconCircleBtn}>
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.photoCounterBadge}>
              <Ionicons name="images-outline" size={13} color="#CBD5E1" style={{ marginRight: 4 }} />
              <Text style={styles.photoCounterText}>
                {activePhotoIndex + 1} / {photoDeck.length}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => {
                Alert.alert(
                  `@${profile.username}`,
                  `Verified DT Member · Member since ${profile.createdAt ? profile.createdAt.split('-')[0] : '2025'}`
                );
              }}
              style={styles.iconCircleBtn}
            >
              <Ionicons name="ellipsis-horizontal" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Tap Zones to browse left/right */}
          <View style={styles.tapZonesRow}>
            <TouchableOpacity
              style={styles.tapZoneLeft}
              onPress={handlePrevPhoto}
              activeOpacity={1}
            />
            <TouchableOpacity
              style={styles.tapZoneRight}
              onPress={handleNextPhoto}
              activeOpacity={1}
            />
          </View>

          {/* Floating Photo Caption Card */}
          {currentPhoto.caption ? (
            <View style={styles.captionGlassCard}>
              <View style={styles.captionBadgeRow}>
                <Ionicons name="chatbubble-ellipses" size={12} color="#6366F1" />
                <Text style={styles.captionBadgeText}>PHOTO STORY #{activePhotoIndex + 1}</Text>
              </View>
              <Text style={styles.captionText}>{currentPhoto.caption}</Text>
            </View>
          ) : null}
        </View>

        {/* PROFILE BODY DETAILS */}
        <View style={styles.profileBody}>
          {/* Identity Header */}
          <View style={styles.headerInfoRow}>
            <View style={{ flex: 1 }}>
              <View style={styles.nameRow}>
                <Text style={styles.fullName}>{profile.name}</Text>
                {profile.verified && (
                  <View style={styles.verifiedBadge}>
                    <Ionicons name="checkmark-circle" size={18} color="#6366F1" />
                  </View>
                )}
              </View>
              <Text style={styles.handle}>@{profile.username}</Text>
            </View>

            {/* Reputation score badge */}
            <View style={styles.reputationCard}>
              <View style={styles.ratingValRow}>
                <Ionicons name="star" size={15} color="#F59E0B" />
                <Text style={styles.reputationScore}>{profile.rating.toFixed(2)}</Text>
              </View>
              <Text style={styles.reputationLabel}>DT Score</Text>
            </View>
          </View>

          {/* Key Quick Attributes Row */}
          <View style={styles.quickAttributesRow}>
            <View style={styles.attributePill}>
              <Ionicons name="location-outline" size={14} color="#94A3B8" />
              <Text style={styles.attributePillText}>{profile.city}</Text>
            </View>

            <View style={styles.attributePill}>
              <Ionicons name="calendar-outline" size={14} color="#94A3B8" />
              <Text style={styles.attributePillText}>
                {profile.age} yrs {profile.dob ? `(${profile.dob.split('-')[0]})` : ''}
              </Text>
            </View>

            {profile.gender ? (
              <View style={styles.attributePill}>
                <Ionicons name="person-outline" size={14} color="#94A3B8" />
                <Text style={styles.attributePillText}>{profile.gender}</Text>
              </View>
            ) : null}

            {profile.occupation ? (
              <View style={styles.attributePill}>
                <Ionicons name="briefcase-outline" size={14} color="#94A3B8" />
                <Text style={styles.attributePillText}>{profile.occupation}</Text>
              </View>
            ) : null}
          </View>

          {/* Languages spoken */}
          {profile.languages && profile.languages.length > 0 && (
            <View style={styles.languagesRow}>
              <Ionicons name="language-outline" size={14} color="#6366F1" />
              <Text style={styles.languagesLabel}>Speaks:</Text>
              <Text style={styles.languagesText}>{profile.languages.join(' · ')}</Text>
            </View>
          )}

          {/* Bio Quote */}
          <View style={styles.bioContainer}>
            <Text style={styles.bioText}>"{profile.bio}"</Text>
          </View>

          {/* GOING OUT VIBE DNA (Key Decision Factor for Hanging Out) */}
          {profile.goingOutVibes && (
            <View style={styles.vibeDnaContainer}>
              <LinearGradient
                colors={['#161A2B', '#111320']}
                style={styles.vibeDnaGradient}
              >
                <View style={styles.vibeDnaHeader}>
                  <View style={styles.vibeIconBox}>
                    <Ionicons name="flash" size={18} color="#FF5E36" />
                  </View>
                  <View>
                    <Text style={styles.vibeDnaTitle}>Going Out Vibe DNA</Text>
                    <Text style={styles.vibeDnaSubtitle}>
                      Match compatibility for nightlife & hangouts
                    </Text>
                  </View>
                </View>

                <View style={styles.vibeGrid}>
                  {/* Energy Level */}
                  <View style={styles.vibeCell}>
                    <Text style={styles.vibeCellLabel}>ENERGY LEVEL</Text>
                    <View style={styles.vibeCellValRow}>
                      <Ionicons name="battery-charging" size={15} color="#10B981" />
                      <Text style={styles.vibeCellVal}>{profile.goingOutVibes.energyLevel}</Text>
                    </View>
                  </View>

                  {/* Bill Split Preference */}
                  <View style={styles.vibeCell}>
                    <Text style={styles.vibeCellLabel}>BILL SPLITTING</Text>
                    <View style={styles.vibeCellValRow}>
                      <Ionicons name="card-outline" size={15} color="#6366F1" />
                      <Text style={styles.vibeCellVal}>{profile.goingOutVibes.billSplitPreference}</Text>
                    </View>
                  </View>

                  {/* Weekend Style */}
                  <View style={[styles.vibeCell, { width: '100%' }]}>
                    <Text style={styles.vibeCellLabel}>WEEKEND STYLE</Text>
                    <Text style={styles.vibeCellValHighlight}>
                      {profile.goingOutVibes.weekendStyle}
                    </Text>
                  </View>

                  {/* Spontaneity Bar */}
                  <View style={[styles.vibeCell, { width: '100%' }]}>
                    <View style={styles.spontaneityHeader}>
                      <Text style={styles.vibeCellLabel}>SPONTANEITY SCALE</Text>
                      <Text style={styles.spontaneityPercent}>
                        {profile.goingOutVibes.spontaneityScale}%
                      </Text>
                    </View>
                    <View style={styles.meterTrack}>
                      <View
                        style={[
                          styles.meterFill,
                          { width: `${profile.goingOutVibes.spontaneityScale}%` },
                        ]}
                      />
                    </View>
                    <View style={styles.meterLabels}>
                      <Text style={styles.meterSubText}>Plans 2 weeks ahead</Text>
                      <Text style={styles.meterSubText}>"Call me in 10 mins"</Text>
                    </View>
                  </View>

                  {/* Drink Vibe */}
                  {profile.goingOutVibes.drinkVibe ? (
                    <View style={styles.vibeCell}>
                      <Text style={styles.vibeCellLabel}>DRINK VIBE</Text>
                      <Text style={styles.vibeCellVal}>{profile.goingOutVibes.drinkVibe}</Text>
                    </View>
                  ) : null}

                  {/* Ideal First Hangout */}
                  {profile.goingOutVibes.idealFirstHangout ? (
                    <View style={styles.vibeCell}>
                      <Text style={styles.vibeCellLabel}>IDEAL FIRST HANGOUT</Text>
                      <Text style={styles.vibeCellVal}>{profile.goingOutVibes.idealFirstHangout}</Text>
                    </View>
                  ) : null}
                </View>
              </LinearGradient>
            </View>
          )}

          {/* ICEBREAKER PROMPTS */}
          {profile.prompts && profile.prompts.length > 0 && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionHeading}>Icebreaker Prompts</Text>
              {profile.prompts.map((prompt) => (
                <View key={prompt.id} style={styles.promptCard}>
                  <Text style={styles.promptQuestion}>{prompt.question}</Text>
                  <Text style={styles.promptAnswer}>{prompt.answer}</Text>
                </View>
              ))}
            </View>
          )}

          {/* ACTIVE COMPANION MODES */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Active Companion Modes</Text>
            <View style={styles.modesWrap}>
              {profile.activeModes.map((modeKey) => {
                const mode = Colors.modes[modeKey];
                if (!mode) return null;
                return (
                  <View
                    key={modeKey}
                    style={[
                      styles.modeChip,
                      { backgroundColor: mode.soft, borderColor: mode.primary },
                    ]}
                  >
                    <PremiumEmoji name={mode.emoji} size={15} style={{ marginRight: 6 }} />
                    <Text style={[styles.modeTitle, { color: mode.primary }]}>
                      {mode.title}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* VIBE & PASSIONS TAGS */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionHeading}>Passions & Vibes</Text>
            <View style={styles.tagsWrap}>
              {profile.vibeTags.map((tag, idx) => (
                <View key={idx} style={styles.tagChip}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* TRUST BADGES */}
          {profile.badges && profile.badges.length > 0 && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionHeading}>Trust & Badges</Text>
              <View style={styles.badgesList}>
                {profile.badges.map((b) => (
                  <View key={b.id} style={styles.badgeItem}>
                    <View style={[styles.badgeIconBox, { backgroundColor: `${b.color}25` }]}>
                      <Ionicons name={b.icon as any} size={18} color={b.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.badgeName}>{b.name}</Text>
                      <Text style={styles.badgeSub}>Verified by DT platform standards</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      {/* BOTTOM FIXED CTA ACTION BAR */}
      <View style={styles.bottomActionBar}>
        <LinearGradient
          colors={['transparent', 'rgba(7, 8, 12, 0.98)', '#07080C']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.bottomButtonsRow}>
          {isMe ? (
            <TouchableOpacity
              style={styles.editMyProfileBtn}
              onPress={() => router.push('/profile/edit' as any)}
              activeOpacity={0.88}
            >
              <Ionicons name="pencil" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.editMyProfileText}>Customize My Profile</Text>
            </TouchableOpacity>
          ) : (
            <>
              {/* Direct Message Button */}
              <TouchableOpacity
                style={styles.messageBtn}
                onPress={handleMessage}
                activeOpacity={0.85}
              >
                <Ionicons name="chatbubble-ellipses" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.messageBtnText}>Message</Text>
              </TouchableOpacity>

              {/* Hangout Invite Button */}
              <TouchableOpacity
                style={[styles.inviteBtn, inviteSent && styles.inviteBtnSent]}
                onPress={handleSendInvite}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={inviteSent ? ['#10B981', '#059669'] : ['#6366F1', '#4F46E5']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.inviteGradient}
                >
                  <Ionicons
                    name={inviteSent ? 'checkmark-circle' : 'flash'}
                    size={18}
                    color="#FFFFFF"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.inviteBtnText}>
                    {inviteSent ? 'Invited' : 'Invite Out'}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  scroll: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  notFoundTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginTop: Spacing.md,
  },
  notFoundSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  floatingBackBtn: {
    position: 'absolute',
    top: Spacing.xl,
    left: Spacing.lg,
    width: 42,
    height: 42,
    borderRadius: Radii.full,
    backgroundColor: '#1E2338',
    alignItems: 'center',
    justifyContent: 'center',
  },
  returnBtn: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: Radii.full,
  },
  returnBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // Photo hero
  photoContainer: {
    width: SCREEN_WIDTH,
    height: PHOTO_HEIGHT,
    position: 'relative',
    backgroundColor: '#101424',
  },
  heroImage: {
    width: SCREEN_WIDTH,
    height: PHOTO_HEIGHT,
  },
  storyProgressRow: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    flexDirection: 'row',
    gap: 4,
    zIndex: 10,
  },
  storyProgressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  storyProgressTrackActive: {
    backgroundColor: '#FFFFFF',
  },
  storyProgressTrackSeen: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  floatingTopBar: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  iconCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(7, 8, 12, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoCounterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(7, 8, 12, 0.65)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  photoCounterText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '700',
  },
  tapZonesRow: {
    position: 'absolute',
    top: 100,
    bottom: 90,
    left: 0,
    right: 0,
    flexDirection: 'row',
  },
  tapZoneLeft: {
    flex: 1,
  },
  tapZoneRight: {
    flex: 1,
  },
  captionGlassCard: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(20, 23, 36, 0.88)',
    borderRadius: Radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.35)',
    ...Shadows.card,
  },
  captionBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  captionBadgeText: {
    color: '#818CF8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  captionText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },

  // Profile Body
  profileBody: {
    backgroundColor: '#07080C',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    marginTop: -10,
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
  },
  headerInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fullName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  verifiedBadge: {
    marginLeft: 6,
  },
  handle: {
    color: '#6366F1',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  reputationCard: {
    backgroundColor: '#141724',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
  },
  ratingValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reputationScore: {
    color: '#F59E0B',
    fontSize: 15,
    fontWeight: '900',
  },
  reputationLabel: {
    color: '#94A3B8',
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
  },

  // Quick attributes
  quickAttributesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: Spacing.md,
  },
  attributePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121422',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    gap: 5,
  },
  attributePillText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  languagesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.md,
  },
  languagesLabel: {
    color: '#818CF8',
    fontSize: 12,
    fontWeight: '700',
  },
  languagesText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
  bioContainer: {
    backgroundColor: '#121422',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderLeftWidth: 3,
    borderLeftColor: '#6366F1',
    marginBottom: Spacing.lg,
  },
  bioText: {
    color: '#E2E8F0',
    fontSize: 14,
    lineHeight: 22,
    fontStyle: 'italic',
  },

  // Going Out Vibe DNA
  vibeDnaContainer: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 94, 54, 0.3)',
    marginBottom: Spacing.xl,
    ...Shadows.card,
  },
  vibeDnaGradient: {
    padding: Spacing.lg,
  },
  vibeDnaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: Spacing.md,
  },
  vibeIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.md,
    backgroundColor: 'rgba(255, 94, 54, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vibeDnaTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  vibeDnaSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 1,
  },
  vibeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  vibeCell: {
    width: '48%',
    backgroundColor: '#0E101B',
    padding: 10,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  vibeCellLabel: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  vibeCellValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  vibeCellVal: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '700',
  },
  vibeCellValHighlight: {
    color: '#FF5E36',
    fontSize: 13,
    fontWeight: '800',
  },
  spontaneityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  spontaneityPercent: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '900',
  },
  meterTrack: {
    height: 6,
    backgroundColor: '#1E2338',
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  meterFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: Radii.full,
  },
  meterLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  meterSubText: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '600',
  },

  // Icebreaker Prompts
  sectionContainer: {
    marginBottom: Spacing.xl,
  },
  sectionHeading: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: Spacing.sm,
  },
  promptCard: {
    backgroundColor: '#121422',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
    marginBottom: 10,
  },
  promptQuestion: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  promptAnswer: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },

  // Modes
  modesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.full,
    borderWidth: 1,
    gap: 6,
  },
  modeEmoji: {
    fontSize: 13,
  },
  modeTitle: {
    fontSize: 12,
    fontWeight: '700',
  },

  // Passions
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#141724',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  tagText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },

  // Badges
  badgesList: {
    gap: 8,
  },
  badgeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121422',
    borderRadius: Radii.md,
    padding: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  badgeIconBox: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  badgeSub: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 1,
  },

  // Bottom action bar
  bottomActionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
    paddingBottom: 15,
  },
  bottomButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  messageBtn: {
    flex: 1,
    height: 48,
    backgroundColor: '#1E2338',
    borderRadius: Radii.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  messageBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  inviteBtn: {
    flex: 1.2,
    height: 48,
    borderRadius: Radii.full,
    overflow: 'hidden',
    ...Shadows.neon('#6366F1'),
  },
  inviteBtnSent: {
    shadowColor: '#10B981',
  },
  inviteGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  editMyProfileBtn: {
    flex: 1,
    height: 48,
    backgroundColor: '#6366F1',
    borderRadius: Radii.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.neon('#6366F1'),
  },
  editMyProfileText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
