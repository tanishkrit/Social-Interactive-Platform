import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { DatingProfile } from '../../types/dating';
import { Radii, Spacing } from '../../theme';
import PremiumEmoji from '../PremiumEmoji';
import { useAuthStore } from '../../store/useAuthStore';

const { width } = Dimensions.get('window');

interface MutualMatchModalProps {
  visible: boolean;
  matchedProfile: DatingProfile | null;
  initialComment?: string;
  onSendMessage: (profile: DatingProfile) => void;
  onKeepSwiping: () => void;
}

export const MutualMatchModal: React.FC<MutualMatchModalProps> = ({
  visible,
  matchedProfile,
  initialComment,
  onSendMessage,
  onKeepSwiping,
}) => {
  const currentUser = useAuthStore((state) => state.user);

  if (!matchedProfile) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onKeepSwiping}>
      <View style={styles.backdrop}>
        <LinearGradient
          colors={['rgba(255, 46, 99, 0.25)', '#07080C', '#07080C']}
          style={styles.gradientContainer}
        >
          {/* Header Animation */}
          <View style={styles.topBadgeRow}>
            <PremiumEmoji name="sparkles" size={24} glowing glowColor="#FF2E63" />
            <Text style={styles.headerSubtitle}>MUTUAL CONNECTION UNLOCKED</Text>
            <PremiumEmoji name="sparkles" size={24} glowing glowColor="#FF2E63" />
          </View>

          <Text style={styles.matchHeadline}>It's a Match!</Text>
          <Text style={styles.matchSubhead}>
            You and {matchedProfile.name} share mutual chemistry
          </Text>

          {/* Overlapping Glowing Avatars */}
          <View style={styles.avatarsRow}>
            {/* Current user */}
            <View style={[styles.avatarRing, { borderColor: '#A855F7' }]}>
              <Image
                source={{
                  uri:
                    currentUser?.avatar ||
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
                }}
                style={styles.avatarImg}
              />
            </View>

            {/* Center Heart Emblem */}
            <View style={styles.heartEmblem}>
              <PremiumEmoji name="custom_dating" size={32} glowing glowColor="#FF2E63" />
            </View>

            {/* Matched user */}
            <View style={[styles.avatarRing, { borderColor: '#FF2E63' }]}>
              <Image source={{ uri: matchedProfile.avatar }} style={styles.avatarImg} />
            </View>
          </View>

          {/* MBTI Compatibility */}
          <View style={styles.compatibilityPill}>
            <Text style={styles.compatPillText}>
              ✨ {matchedProfile.mbti} • {matchedProfile.compatibilityScore}% Compatibility
            </Text>
          </View>

          {/* Intro Comment Preview */}
          {initialComment ? (
            <View style={styles.commentBox}>
              <Text style={styles.commentLabel}>OPENING SPARK</Text>
              <Text style={styles.commentText}>"{initialComment}"</Text>
            </View>
          ) : null}

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.chatBtn}
              onPress={() => onSendMessage(matchedProfile)}
              activeOpacity={0.85}
            >
              <Ionicons name="chatbubble-ellipses" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.chatBtnText}>Send Message to {matchedProfile.name}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.keepSwipingBtn}
              onPress={onKeepSwiping}
              activeOpacity={0.8}
            >
              <Text style={styles.keepSwipingText}>Keep Swiping</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  topBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#FF6B8B',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  matchHeadline: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 6,
  },
  matchSubhead: {
    color: '#CBD5E1',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
    position: 'relative',
  },
  avatarRing: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 3,
    padding: 3,
    backgroundColor: '#121524',
    shadowColor: '#FF2E63',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: 48,
  },
  heartEmblem: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1B1528',
    borderWidth: 2,
    borderColor: '#FF2E63',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -12,
    zIndex: 10,
    elevation: 10,
  },
  compatibilityPill: {
    backgroundColor: 'rgba(168, 85, 247, 0.18)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.4)',
    marginBottom: Spacing.lg,
  },
  compatPillText: {
    color: '#E9D5FF',
    fontSize: 13,
    fontWeight: '800',
  },
  commentBox: {
    backgroundColor: 'rgba(255, 46, 99, 0.1)',
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.3)',
    marginBottom: Spacing.xl,
    maxWidth: width - 60,
  },
  commentLabel: {
    color: '#FF2E63',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 4,
    textAlign: 'center',
  },
  commentText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  actionsContainer: {
    width: '100%',
    gap: 12,
  },
  chatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF2E63',
    paddingVertical: 16,
    borderRadius: Radii.full,
    shadowColor: '#FF2E63',
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 6,
  },
  chatBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  keepSwipingBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  keepSwipingText: {
    color: '#CBD5E1',
    fontSize: 14,
    fontWeight: '700',
  },
});
