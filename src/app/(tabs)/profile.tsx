import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors } from '../../theme/colors';
import { Spacing, Radii, Shadows } from '../../theme';
import { PhotoItem } from '../../types/user';
import PremiumEmoji from '../../components/PremiumEmoji';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out of DT?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/welcome' as any);
        },
      },
    ]);
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loggedOutContainer}>
          <Ionicons name="person-circle-outline" size={64} color="#64748B" />
          <Text style={styles.loggedOutTitle}>Sign in to view your profile</Text>
          <TouchableOpacity
            style={styles.signInBtn}
            onPress={() => router.push('/login' as any)}
          >
            <Text style={styles.signInBtnText}>Sign In / Create Account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const stories: PhotoItem[] =
    user.photosWithCaptions && user.photosWithCaptions.length > 0
      ? user.photosWithCaptions
      : (user.photos || [user.avatar]).map((url, i) => ({
          id: `p-${i}`,
          url,
          caption: i === 0 ? 'Living in the moment ⚡' : 'Exploring the vibe around town',
        }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Cover / Header Glow */}
        <View style={styles.headerCover}>
          <LinearGradient
            colors={['#2A184D', '#121422', '#07080C']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.headerActions}>
            <View style={styles.brandTitle}>
              <Text style={styles.brandText}>DT PROFILE</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity
                style={styles.previewIconBtn}
                onPress={() => router.push(`/user/${user.id}` as any)}
              >
                <Ionicons name="eye-outline" size={18} color="#CBD5E1" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.logoutIconBtn} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Profile Card Overlay */}
        <View style={styles.profileCard}>
          {/* Avatar & Badges */}
          <View style={styles.avatarRow}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
              {user.verified && (
                <View style={styles.verifiedDot}>
                  <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                </View>
              )}
            </View>

            <TouchableOpacity
              style={styles.editProfileBtn}
              onPress={() => router.push('/profile/edit' as any)}
              activeOpacity={0.8}
            >
              <Ionicons name="pencil" size={14} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.editProfileBtnText}>Customize Profile</Text>
            </TouchableOpacity>
          </View>

          {/* User Info */}
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>

          {/* Location, DOB & 18+ Verification */}
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="location-sharp" size={13} color="#94A3B8" />
              <Text style={styles.metaText}>{user.city}</Text>
            </View>
            <Text style={styles.metaDot}>•</Text>
            <View style={styles.metaItem}>
              <Ionicons name="shield-checkmark" size={13} color="#10B981" />
              <Text style={[styles.metaText, { color: '#10B981', fontWeight: '700' }]}>
                {user.age} yrs · 18+ Verified
              </Text>
            </View>
            {user.dob ? (
              <>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.metaText}>Born {user.dob.split('-')[0]}</Text>
              </>
            ) : null}
          </View>

          {/* Gender & Occupation & Languages Chips */}
          <View style={styles.attributesWrap}>
            {user.gender ? (
              <View style={styles.attributeChip}>
                <Ionicons name="person-outline" size={12} color="#818CF8" />
                <Text style={styles.attributeText}>{user.gender}</Text>
              </View>
            ) : null}
            {user.occupation ? (
              <View style={styles.attributeChip}>
                <Ionicons name="briefcase-outline" size={12} color="#818CF8" />
                <Text style={styles.attributeText}>{user.occupation}</Text>
              </View>
            ) : null}
            {user.languages && user.languages.length > 0 ? (
              <View style={styles.attributeChip}>
                <Ionicons name="language-outline" size={12} color="#818CF8" />
                <Text style={styles.attributeText}>{user.languages.join(', ')}</Text>
              </View>
            ) : null}
          </View>

          {/* Stats Bar */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={styles.ratingValRow}>
                <Ionicons name="star" size={14} color="#F59E0B" />
                <Text style={styles.statValue}>{user.rating.toFixed(2)}</Text>
              </View>
              <Text style={styles.statLabel}>DT Reputation</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.hangoutsCompleted}</Text>
              <Text style={styles.statLabel}>Hangouts Completed</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: '#10B981' }]}>100%</Text>
              <Text style={styles.statLabel}>Show-up Rate</Text>
            </View>
          </View>

          {/* Bio */}
          <Text style={styles.bio}>{user.bio}</Text>
        </View>

        {/* PHOTO STORY DECK WITH CAPTIONS */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionTitle}>Photo Story Deck</Text>
              <Text style={styles.sectionSubtitle}>
                {stories.length} captioned photos · Seen by prospective companions
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/profile/edit' as any)}
              style={styles.editPhotosHeaderBtn}
            >
              <Text style={styles.editPhotosHeaderText}>+ Edit Deck</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.storiesScroll}
          >
            {stories.map((item, idx) => (
              <TouchableOpacity
                key={item.id}
                style={styles.storyCard}
                activeOpacity={0.9}
                onPress={() => router.push(`/user/${user.id}` as any)}
              >
                <Image source={{ uri: item.url }} style={styles.storyImage} />
                <LinearGradient
                  colors={['transparent', 'rgba(7, 8, 12, 0.5)', 'rgba(7, 8, 12, 0.95)']}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.storyNumberBadge}>
                  <Text style={styles.storyNumberText}>#{idx + 1}</Text>
                </View>
                <View style={styles.storyCaptionBox}>
                  <Text style={styles.storyCaptionText} numberOfLines={2}>
                    {item.caption || 'Hangout memory'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* GOING OUT VIBE DNA */}
        {user.goingOutVibes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Going Out Vibe DNA</Text>
            <Text style={styles.sectionSubtitle}>Compatibility metrics for going out together</Text>

            <View style={styles.vibeDnaBox}>
              <LinearGradient
                colors={['#161A2B', '#101424']}
                style={styles.vibeGradient}
              >
                <View style={styles.vibeGrid}>
                  <View style={styles.vibeItem}>
                    <Text style={styles.vibeLabel}>ENERGY</Text>
                    <Text style={styles.vibeVal}>{user.goingOutVibes.energyLevel}</Text>
                  </View>
                  <View style={styles.vibeItem}>
                    <Text style={styles.vibeLabel}>BILL SPLITTING</Text>
                    <Text style={styles.vibeVal}>{user.goingOutVibes.billSplitPreference}</Text>
                  </View>
                  <View style={[styles.vibeItem, { width: '100%' }]}>
                    <Text style={styles.vibeLabel}>WEEKEND STYLE</Text>
                    <Text style={[styles.vibeVal, { color: '#FF5E36' }]}>
                      {user.goingOutVibes.weekendStyle}
                    </Text>
                  </View>
                  <View style={[styles.vibeItem, { width: '100%' }]}>
                    <View style={styles.spontaneityHeader}>
                      <Text style={styles.vibeLabel}>SPONTANEITY</Text>
                      <Text style={styles.spontaneityPercent}>
                        {user.goingOutVibes.spontaneityScale}%
                      </Text>
                    </View>
                    <View style={styles.meterTrack}>
                      <View
                        style={[
                          styles.meterFill,
                          { width: `${user.goingOutVibes.spontaneityScale}%` },
                        ]}
                      />
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </View>
          </View>
        )}

        {/* ICEBREAKER PROMPTS */}
        {user.prompts && user.prompts.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Icebreaker Prompts</Text>
            {user.prompts.map((p) => (
              <View key={p.id} style={styles.promptCard}>
                <Text style={styles.promptQuestion}>{p.question}</Text>
                <Text style={styles.promptAnswer}>{p.answer}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Active Modes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Activity Modes</Text>
          <Text style={styles.sectionSubtitle}>Modes where you are open to companion requests</Text>
          <View style={styles.modesWrap}>
            {user.activeModes.map((modeKey) => {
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
                  <Text style={[styles.modeTitle, { color: mode.primary }]}>{mode.title}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Vibe & Passion Tags */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vibe & Passions</Text>
          <View style={styles.tagsWrap}>
            {user.vibeTags.map((tag, idx) => (
              <View key={idx} style={styles.tagChip}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Safety & Trust Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trust & Verification Badges</Text>
          <View style={styles.badgesList}>
            {user.badges.map((b) => (
              <View key={b.id} style={styles.badgeCard}>
                <View style={[styles.badgeIcon, { backgroundColor: `${b.color}25` }]}>
                  <Ionicons name={b.icon as any} size={18} color={b.color} />
                </View>
                <View style={styles.badgeInfo}>
                  <Text style={styles.badgeName}>{b.name}</Text>
                  <Text style={styles.badgeDesc}>Verified by DT platform standards</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>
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
  headerCover: {
    height: 120,
    width: '100%',
    position: 'relative',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandTitle: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  brandText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  previewIconBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: '#1E2338',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  logoutIconBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    marginHorizontal: Spacing.lg,
    marginTop: -40,
    backgroundColor: '#141724',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    ...Shadows.card,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: Radii.full,
    borderWidth: 3,
    borderColor: '#6366F1',
  },
  verifiedDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#141724',
  },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6366F1',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.full,
    ...Shadows.neon('#6366F1'),
  },
  editProfileBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  username: {
    color: '#6366F1',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
  metaDot: {
    color: '#475569',
    fontSize: 10,
  },
  attributesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: Spacing.md,
  },
  attributeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2338',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    gap: 4,
  },
  attributeText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0F121C',
    borderRadius: Radii.lg,
    paddingVertical: 12,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  ratingValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  bio: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
  },

  // Section
  section: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
    marginBottom: 8,
  },
  editPhotosHeaderBtn: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  editPhotosHeaderText: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '700',
  },

  // Stories
  storiesScroll: {
    gap: 12,
  },
  storyCard: {
    width: 160,
    height: 220,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#141724',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  storyImage: {
    width: '100%',
    height: '100%',
  },
  storyNumberBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(7, 8, 12, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  storyNumberText: {
    color: '#818CF8',
    fontSize: 10,
    fontWeight: '800',
  },
  storyCaptionBox: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    backgroundColor: 'rgba(7, 8, 12, 0.8)',
    borderRadius: Radii.sm,
    padding: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  storyCaptionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 14,
  },

  // Vibe DNA
  vibeDnaBox: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 94, 54, 0.25)',
  },
  vibeGradient: {
    padding: Spacing.md,
  },
  vibeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  vibeItem: {
    width: '48%',
    backgroundColor: '#0E101B',
    padding: 8,
    borderRadius: Radii.sm,
  },
  vibeLabel: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  vibeVal: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '700',
  },
  spontaneityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  spontaneityPercent: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '800',
  },
  meterTrack: {
    height: 4,
    backgroundColor: '#1E2338',
    borderRadius: 2,
    overflow: 'hidden',
  },
  meterFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 2,
  },

  // Prompts
  promptCard: {
    backgroundColor: '#141724',
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
    marginBottom: 8,
  },
  promptQuestion: {
    color: '#818CF8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  promptAnswer: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },

  // Modes
  modesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  modeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
    gap: 6,
  },
  modeEmoji: {
    fontSize: 12,
  },
  modeTitle: {
    fontSize: 12,
    fontWeight: '700',
  },

  // Tags
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  tagChip: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.sm,
  },
  tagText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },

  // Badges
  badgesList: {
    gap: 10,
    marginTop: 8,
  },
  badgeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F121C',
    padding: 10,
    borderRadius: Radii.lg,
  },
  badgeIcon: {
    width: 36,
    height: 36,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  badgeInfo: {
    flex: 1,
  },
  badgeName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  badgeDesc: {
    color: '#64748B',
    fontSize: 11,
  },

  // Logged out
  loggedOutContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  loggedOutTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: Spacing.lg,
  },
  signInBtn: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: Radii.full,
  },
  signInBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
