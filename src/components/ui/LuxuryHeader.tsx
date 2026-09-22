import React from 'react';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LuxuryDark, Spacing } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

interface Props {
  onOpenCreate?: () => void;
}

export const LuxuryHeader: React.FC<Props> = ({ onOpenCreate }) => {
  const { userProfile, invites, setCreateModalOpen } = useAppStore();
  const pendingInvitesCount = invites.filter((i) => i.status === 'pending').length;

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.brandContainer}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandBadgeText}>SYNC</Text>
          </View>
          <View>
            <Text style={styles.brandTitle}>Do Together</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={12} color="#00D2FF" />
              <Text style={styles.locationText}>Downtown Core • 15km</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
            onPress={() => setCreateModalOpen(true)}>
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </Pressable>

          <Pressable style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
            <Ionicons name="notifications-outline" size={18} color="#FFFFFF" />
            {pendingInvitesCount > 0 && (
              <View style={styles.notificationDot}>
                <Text style={styles.notificationDotText}>{pendingInvitesCount}</Text>
              </View>
            )}
          </Pressable>

          <View style={styles.avatarContainer}>
            <Image source={{ uri: userProfile.avatar }} style={styles.avatarImage} />
            <View style={styles.onlineBadge} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: LuxuryDark.background,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  brandBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(99, 102, 241, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.6)',
  },
  brandBadgeText: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  brandTitle: {
    color: LuxuryDark.text,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  locationText: {
    color: LuxuryDark.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: LuxuryDark.cardElevated,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    position: 'relative',
  },
  avatarImage: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: LuxuryDark.success,
    borderWidth: 1.5,
    borderColor: LuxuryDark.background,
  },
  notificationDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FF2E63',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDotText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
});
