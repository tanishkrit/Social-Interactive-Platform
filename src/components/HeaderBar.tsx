import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/useAuthStore';
import { Spacing, Radii } from '../theme';

interface HeaderBarProps {
  onOpenCreate: () => void;
  onOpenProfile: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ onOpenCreate, onOpenProfile }) => {
  const user = useAuthStore((s) => s.user);

  return (
    <View style={styles.header}>
      {/* Brand & City */}
      <View style={styles.leftCol}>
        <View style={styles.logoRow}>
          <Text style={styles.logoText}>DT</Text>
          <View style={styles.glowDot} />
        </View>
        <View style={styles.locationChip}>
          <Ionicons name="location-sharp" size={12} color="#6366F1" />
          <Text style={styles.locationText}>{user?.city || 'Downtown Metro'}</Text>
        </View>
      </View>

      {/* Right Actions: Host Hangout & Profile */}
      <View style={styles.rightCol}>
        <TouchableOpacity
          style={styles.hostButton}
          onPress={onOpenCreate}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={16} color="#FFFFFF" />
          <Text style={styles.hostButtonText}>Host Hangout</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.avatarButton}
          onPress={onOpenProfile}
          activeOpacity={0.8}
        >
          <Image
            source={{
              uri:
                user?.avatar ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
            }}
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    backgroundColor: '#07080C',
  },
  leftCol: {
    flexDirection: 'column',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  glowDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#6366F1',
    marginLeft: 4,
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 3,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  hostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2338',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.35)',
  },
  hostButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  avatarButton: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    borderWidth: 1.5,
    borderColor: '#6366F1',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
});
