import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { DatingProfile, DatingPrompt } from '../../types/dating';
import { Radii, Spacing } from '../../theme';
import PremiumEmoji from '../PremiumEmoji';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - Spacing.lg * 2;

interface DatingCardProps {
  profile: DatingProfile;
  onLikeItem?: (target: { type: 'photo' | 'prompt'; content: string; label?: string }) => void;
  scrollable?: boolean;
}

export const DatingCard: React.FC<DatingCardProps> = ({
  profile,
  onLikeItem,
  scrollable = true,
}) => {
  const photo1 = profile.photosWithCaptions[0];
  const photo2 = profile.photosWithCaptions[1];
  const photo3 = profile.photosWithCaptions[2];

  const prompt1 = profile.prompts[0];
  const prompt2 = profile.prompts[1];

  const content = (
    <View style={styles.cardContainer}>
      {/* 1. Main Hero Photo */}
      <View style={styles.photoContainer}>
        <Image source={{ uri: photo1?.url || profile.avatar }} style={styles.photoMain} />
        <LinearGradient
          colors={['rgba(7,8,12,0.1)', 'rgba(7,8,12,0.4)', 'rgba(7,8,12,0.95)']}
          style={styles.heroGradient}
        >
          {/* MBTI & Compatibility Badge (Boo style) */}
          <View style={styles.badgeRow}>
            <View style={styles.mbtiBadge}>
              <PremiumEmoji name="sparkles" size={13} style={{ marginRight: 5 }} />
              <Text style={styles.mbtiText}>{profile.mbti}</Text>
            </View>
            <View style={styles.compatBadge}>
              <Text style={styles.compatText}>{profile.compatibilityScore}% Match</Text>
            </View>
          </View>

          {/* User Name & Age */}
          <View style={styles.nameRow}>
            <Text style={styles.nameText}>
              {profile.name}, {profile.age}
            </Text>
            {profile.verified && (
              <Ionicons name="checkmark-circle" size={20} color="#38BDF8" style={{ marginLeft: 6 }} />
            )}
          </View>

          {/* Location & Occupation */}
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={14} color="#94A3B8" />
            <Text style={styles.metaText}>{profile.city} • {profile.distance}</Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="briefcase-outline" size={14} color="#94A3B8" />
            <Text style={styles.metaText}>{profile.occupation}</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Bio / Tagline */}
      {profile.bio ? (
        <View style={styles.bioContainer}>
          <Text style={styles.bioText}>"{profile.bio}"</Text>
        </View>
      ) : null}

      {/* 2. Prompt 1 (Hinge style prompt) */}
      {prompt1 && (
        <View style={styles.promptCard}>
          <View style={styles.promptHeaderRow}>
            <Text style={styles.promptQuestion}>{prompt1.question}</Text>
            {onLikeItem && (
              <TouchableOpacity
                style={styles.promptLikeBtn}
                onPress={() =>
                  onLikeItem({
                    type: 'prompt',
                    content: prompt1.answer,
                    label: prompt1.question,
                  })
                }
                activeOpacity={0.8}
              >
                <PremiumEmoji name="custom_dating" size={20} />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.promptAnswer}>{prompt1.answer}</Text>
        </View>
      )}

      {/* 3. Lifestyle Photo 2 with Caption */}
      {photo2 && (
        <View style={styles.photoContainerSecondary}>
          <Image source={{ uri: photo2.url }} style={styles.photoSecondary} />
          {photo2.caption && (
            <LinearGradient
              colors={['transparent', 'rgba(7,8,12,0.85)']}
              style={styles.captionOverlay}
            >
              <Text style={styles.photoCaption}>{photo2.caption}</Text>
              {onLikeItem && (
                <TouchableOpacity
                  style={styles.captionLikeBtn}
                  onPress={() =>
                    onLikeItem({
                      type: 'photo',
                      content: photo2.url,
                      label: photo2.caption,
                    })
                  }
                  activeOpacity={0.8}
                >
                  <PremiumEmoji name="custom_dating" size={18} />
                </TouchableOpacity>
              )}
            </LinearGradient>
          )}
        </View>
      )}

      {/* 4. Dating Intentions & Going Out Vibes */}
      <View style={styles.intentionsBox}>
        <View style={styles.intentionsHeader}>
          <PremiumEmoji name="custom_dating" size={18} style={{ marginRight: 6 }} />
          <Text style={styles.intentionsTitle}>DATING INTENTIONS & VIBES</Text>
        </View>
        <Text style={styles.intentionMain}>{profile.datingIntentions}</Text>

        <View style={styles.vibeDetailsGrid}>
          <View style={styles.vibeDetailItem}>
            <Text style={styles.vibeDetailLabel}>⚡ Energy Level</Text>
            <Text style={styles.vibeDetailValue}>{profile.energyLevel}</Text>
          </View>
          <View style={styles.vibeDetailItem}>
            <Text style={styles.vibeDetailLabel}>🥂 Ideal First Date</Text>
            <Text style={styles.vibeDetailValue}>{profile.idealFirstDate}</Text>
          </View>
        </View>
      </View>

      {/* 5. Prompt 2 */}
      {prompt2 && (
        <View style={styles.promptCard}>
          <View style={styles.promptHeaderRow}>
            <Text style={styles.promptQuestion}>{prompt2.question}</Text>
            {onLikeItem && (
              <TouchableOpacity
                style={styles.promptLikeBtn}
                onPress={() =>
                  onLikeItem({
                    type: 'prompt',
                    content: prompt2.answer,
                    label: prompt2.question,
                  })
                }
                activeOpacity={0.8}
              >
                <PremiumEmoji name="custom_dating" size={20} />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.promptAnswer}>{prompt2.answer}</Text>
        </View>
      )}

      {/* 6. Lifestyle Photo 3 with Caption */}
      {photo3 && (
        <View style={styles.photoContainerSecondary}>
          <Image source={{ uri: photo3.url }} style={styles.photoSecondary} />
          {photo3.caption && (
            <LinearGradient
              colors={['transparent', 'rgba(7,8,12,0.85)']}
              style={styles.captionOverlay}
            >
              <Text style={styles.photoCaption}>{photo3.caption}</Text>
              {onLikeItem && (
                <TouchableOpacity
                  style={styles.captionLikeBtn}
                  onPress={() =>
                    onLikeItem({
                      type: 'photo',
                      content: photo3.url,
                      label: photo3.caption,
                    })
                  }
                  activeOpacity={0.8}
                >
                  <PremiumEmoji name="custom_dating" size={18} />
                </TouchableOpacity>
              )}
            </LinearGradient>
          )}
        </View>
      )}

      {/* 7. Vibe Tags */}
      <View style={styles.vibeTagsContainer}>
        <Text style={styles.vibeTagsHeader}>VIBE DNA</Text>
        <View style={styles.tagsRow}>
          {profile.vibeTags.map((tag) => (
            <View key={tag} style={styles.tagChip}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ height: 90 }} />
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {content}
      </ScrollView>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    width: CARD_WIDTH,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  cardContainer: {
    width: CARD_WIDTH,
    backgroundColor: '#121524',
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  photoContainer: {
    width: '100%',
    height: 440,
    position: 'relative',
  },
  photoMain: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingTop: 48,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  mbtiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.5)',
  },
  mbtiText: {
    color: '#E9D5FF',
    fontSize: 11,
    fontWeight: '800',
  },
  compatBadge: {
    backgroundColor: 'rgba(255, 46, 99, 0.25)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.5)',
  },
  compatText: {
    color: '#FF6B8B',
    fontSize: 11,
    fontWeight: '800',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  metaText: {
    color: '#CBD5E1',
    fontSize: 13,
    marginLeft: 6,
    fontWeight: '500',
  },
  bioContainer: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  bioText: {
    color: '#F1F5F9',
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  promptCard: {
    backgroundColor: '#191D2F',
    margin: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.2)',
  },
  promptHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  promptQuestion: {
    color: '#FF2E63',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
    flex: 1,
    marginRight: 8,
  },
  promptLikeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 46, 99, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptAnswer: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 25,
  },
  photoContainerSecondary: {
    width: '100%',
    height: 380,
    marginTop: Spacing.sm,
    position: 'relative',
  },
  photoSecondary: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  captionOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  photoCaption: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    marginRight: 10,
  },
  captionLikeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 46, 99, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  intentionsBox: {
    backgroundColor: 'rgba(255, 46, 99, 0.06)',
    margin: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.25)',
  },
  intentionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  intentionsTitle: {
    color: '#FF2E63',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  intentionMain: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  vibeDetailsGrid: {
    gap: 8,
  },
  vibeDetailItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 10,
    borderRadius: Radii.sm,
  },
  vibeDetailLabel: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
  },
  vibeDetailValue: {
    color: '#F1F5F9',
    fontSize: 13,
    fontWeight: '600',
  },
  vibeTagsContainer: {
    padding: Spacing.lg,
  },
  vibeTagsHeader: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  tagText: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '600',
  },
});
