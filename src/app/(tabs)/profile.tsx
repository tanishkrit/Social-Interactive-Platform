import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors } from '../../theme/colors';
import { Spacing, Radii, Shadows } from '../../theme';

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
            <TouchableOpacity style={styles.logoutIconBtn} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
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
          <View style={styles.cityRow}>
            <Ionicons name="location-sharp" size={13} color="#94A3B8" />
            <Text style={styles.cityText}>{user.city}</Text>
            <Text style={styles.ageDot}>•</Text>
            <Text style={styles.cityText}>{user.age} years old</Text>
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
                  <Text style={styles.modeEmoji}>{mode.emoji}</Text>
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

        <View style={{ height: 40 }} />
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
    borderWidth: 2,
    borderColor: '#141724',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2338',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.4)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.full,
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
    marginBottom: 2,
  },
  username: {
    color: '#6366F1',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cityText: {
    color: '#94A3B8',
    fontSize: 12,
    marginLeft: 3,
  },
  ageDot: {
    color: '#64748B',
    marginHorizontal: 6,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0F121C',
    borderRadius: Radii.lg,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  ratingValRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    marginLeft: 4,
  },
  statLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  bio: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 19,
  },
  section: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    backgroundColor: '#141724',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  sectionSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: Spacing.md,
  },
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
  },
  modeEmoji: {
    fontSize: 13,
    marginRight: 6,
  },
  modeTitle: {
    fontSize: 12,
    fontWeight: '700',
  },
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
