import React from 'react';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { LuxuryDark, Spacing, Radius } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

export const BlindDateHeroCard: React.FC = () => {
  const { blindDate, advanceBlindDateStage } = useAppStore();

  const isMystery = blindDate.revealStage === 'mystery';
  const isChatting = blindDate.revealStage === 'chatting';
  const isUnveiled = blindDate.revealStage === 'unveiled';

  return (
    <View style={styles.cardContainer}>
      <LinearGradient
        colors={['rgba(139, 92, 246, 0.25)', 'rgba(26, 16, 48, 0.95)', '#0D0914']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientCard}>
        {/* Top Header */}
        <View style={styles.topRow}>
          <View style={styles.mysteryBadge}>
            <Text style={styles.mysteryBadgeEmoji}>👀</Text>
            <Text style={styles.mysteryBadgeText}>BLIND DATE MATCH</Text>
          </View>

          <View style={styles.compatibilityBadge}>
            <Ionicons name="sparkles" size={12} color="#FBBF24" />
            <Text style={styles.compatibilityText}>{blindDate.compatibilityScore}% Compatibility</Text>
          </View>
        </View>

        {/* Center: Masked Avatar + Clues */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: blindDate.avatarBlur }}
              style={[styles.blurredAvatar, isUnveiled && styles.unblurredAvatar]}
              blurRadius={isUnveiled ? 0 : 25}
            />
            {!isUnveiled && (
              <View style={styles.maskOverlay}>
                <Ionicons name="lock-closed" size={20} color="#E9D5FF" />
              </View>
            )}
          </View>

          <View style={styles.aliasInfo}>
            <Text style={styles.mysteryAlias}>
              {isUnveiled ? 'Julian Thorne (Unveiled!)' : blindDate.mysteryAlias}
            </Text>
            <Text style={styles.vibeQuote}>{blindDate.vibeStatement}</Text>
          </View>
        </View>

        {/* Secret Trait & Shared Interests */}
        <View style={styles.traitsContainer}>
          <View style={styles.traitChip}>
            <Ionicons name="key-outline" size={13} color="#C084FC" />
            <Text style={styles.traitText}>Secret: {blindDate.secretTrait}</Text>
          </View>
          <View style={styles.locationChip}>
            <Ionicons name="pin-outline" size={13} color="#60A5FA" />
            <Text style={styles.locationChipText}>{blindDate.suggestedVenue}</Text>
          </View>
        </View>

        {/* Action Button */}
        <Pressable
          style={({ pressed }) => [styles.actionPressable, pressed && { opacity: 0.85 }]}
          onPress={advanceBlindDateStage}>
          <LinearGradient
            colors={['#A855F7', '#6366F1']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.actionGradient}>
            <Ionicons
              name={
                isMystery
                  ? 'chatbubbles'
                  : isChatting
                  ? 'eye'
                  : 'refresh'
              }
              size={15}
              color="#FFFFFF"
            />
            <Text style={styles.actionButtonText}>
              {isMystery
                ? 'Enter Anonymous Chat Lounge'
                : isChatting
                ? 'Ready to Unveil Identity'
                : 'Reset Blind Date Demo'}
            </Text>
          </LinearGradient>
        </Pressable>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(168, 85, 247, 0.45)',
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  gradientCard: {
    padding: Spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  mysteryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.25)',
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.5)',
    gap: 4,
  },
  mysteryBadgeEmoji: {
    fontSize: 12,
  },
  mysteryBadgeText: {
    color: '#D8B4FE',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  compatibilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
    gap: 4,
  },
  compatibilityText: {
    color: '#FBBF24',
    fontSize: 11,
    fontWeight: '700',
  },
  avatarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: Spacing.md,
  },
  avatarWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#A855F7',
    position: 'relative',
  },
  blurredAvatar: {
    width: '100%',
    height: '100%',
  },
  unblurredAvatar: {
    width: '100%',
    height: '100%',
  },
  maskOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(30, 10, 50, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aliasInfo: {
    flex: 1,
  },
  mysteryAlias: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  vibeQuote: {
    color: '#D8B4FE',
    fontSize: 12,
    lineHeight: 17,
    fontStyle: 'italic',
  },
  traitsContainer: {
    gap: 6,
    marginBottom: Spacing.md,
  },
  traitChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(192, 132, 252, 0.12)',
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: Radius.xs,
    gap: 6,
  },
  traitText: {
    color: '#E9D5FF',
    fontSize: 12,
    fontWeight: '500',
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(96, 165, 250, 0.12)',
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: Radius.xs,
    gap: 6,
  },
  locationChipText: {
    color: '#93C5FD',
    fontSize: 12,
    fontWeight: '500',
  },
  actionPressable: {
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
