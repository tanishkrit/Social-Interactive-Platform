import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useDatingStore } from '../../store/useDatingStore';
import { DatingProfile } from '../../types/dating';
import { SwipeDeck } from '../../components/dating/SwipeDeck';
import { LikeCommentModal } from '../../components/dating/LikeCommentModal';
import { MutualMatchModal } from '../../components/dating/MutualMatchModal';
import { Radii, Spacing } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';
import { useChatStore } from '../../store/useChatStore';

const { width } = Dimensions.get('window');

export default function DatingArenaScreen() {
  const router = useRouter();

  // Dating Store
  const {
    discoverQueue,
    incomingLikes,
    matches,
    activeTab,
    lastSwipedProfile,
    matchCelebrationProfile,
    setActiveTab,
    setMatchCelebrationProfile,
    swipeLeft,
    swipeRight,
    acceptIncomingLike,
    rejectIncomingLike,
    undoLastSwipe,
    resetDeck,
  } = useDatingStore();

  // Modal States
  const [commentModalVisible, setCommentModalVisible] = useState(false);
  const [targetProfile, setTargetProfile] = useState<DatingProfile | null>(null);
  const [targetItem, setTargetItem] = useState<{
    type: 'photo' | 'prompt';
    content: string;
    label?: string;
  } | null>(null);

  const handleOpenLikeCommentModal = (
    profile: DatingProfile,
    item?: { type: 'photo' | 'prompt'; content: string; label?: string }
  ) => {
    setTargetProfile(profile);
    setTargetItem(item || null);
    setCommentModalVisible(true);
  };

  const handleSendLikeWithComment = (comment: string) => {
    if (!targetProfile) return;
    swipeRight(targetProfile.id, comment, targetItem || undefined);
    setCommentModalVisible(false);
    setTargetProfile(null);
    setTargetItem(null);
  };

  const handleAcceptLike = (likeId: string) => {
    acceptIncomingLike(likeId);
  };

  const handleStartChatWithMatch = (profile: DatingProfile) => {
    setMatchCelebrationProfile(null);
    // Find or start direct chat
    const roomId = useChatStore.getState().startDirectChat({
      id: profile.id,
      name: profile.name,
      username: profile.username,
      avatar: profile.avatar,
    });
    router.push(`/chat/${roomId}` as any);
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back" size={20} color="#CBD5E1" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <View style={styles.badgeRow}>
            <View style={styles.pulsingDot} />
            <Text style={styles.headerSubtitle}>COMPANION ARCHETYPE</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <PremiumEmoji name="custom_dating" size={24} style={{ marginRight: 6 }} />
            <Text style={styles.headerTitle}>Dating Partner</Text>
          </View>
        </View>

        <View style={styles.likesCountBadge}>
          <Text style={styles.likesCountText}>{incomingLikes.length} Likes</Text>
        </View>
      </View>

      {/* Segmented Navigation Tabs */}
      <View style={styles.tabsContainer}>
        {/* Tab 1: Discover */}
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'discover' && styles.tabBtnActive]}
          onPress={() => setActiveTab('discover')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="flame"
            size={16}
            color={activeTab === 'discover' ? '#FF2E63' : '#64748B'}
            style={{ marginRight: 6 }}
          />
          <Text style={[styles.tabText, activeTab === 'discover' && styles.tabTextActive]}>
            Discover
          </Text>
        </TouchableOpacity>

        {/* Tab 2: Liked You */}
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'likes' && styles.tabBtnActive]}
          onPress={() => setActiveTab('likes')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="heart"
            size={16}
            color={activeTab === 'likes' ? '#FF2E63' : '#64748B'}
            style={{ marginRight: 6 }}
          />
          <Text style={[styles.tabText, activeTab === 'likes' && styles.tabTextActive]}>
            Liked You
          </Text>
          {incomingLikes.length > 0 && (
            <View style={styles.tabBadge}>
              <Text style={styles.tabBadgeText}>{incomingLikes.length}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Tab 3: Matches */}
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'matches' && styles.tabBtnActive]}
          onPress={() => setActiveTab('matches')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="chatbubbles"
            size={16}
            color={activeTab === 'matches' ? '#A855F7' : '#64748B'}
            style={{ marginRight: 6 }}
          />
          <Text style={[styles.tabText, activeTab === 'matches' && styles.tabTextActive]}>
            Matches
          </Text>
          {matches.length > 0 && (
            <View style={[styles.tabBadge, { backgroundColor: '#A855F7' }]}>
              <Text style={styles.tabBadgeText}>{matches.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Main Tab Content */}
      <View style={styles.contentArea}>
        {/* TAB 1: DISCOVER (Hinge/Boo Swipe Deck) */}
        {activeTab === 'discover' && (
          <SwipeDeck
            profiles={discoverQueue}
            onSwipeLeft={(profile) => swipeLeft(profile.id)}
            onSwipeRight={(profile, comment, item) => swipeRight(profile.id, comment, item)}
            onUndo={undoLastSwipe}
            canUndo={!!lastSwipedProfile}
            onOpenLikeCommentModal={handleOpenLikeCommentModal}
            onResetDeck={resetDeck}
          />
        )}

        {/* TAB 2: LIKED YOU (Incoming queue) */}
        {activeTab === 'likes' && (
          <ScrollView contentContainerStyle={styles.likesScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.likesHeroBanner}>
              <View style={styles.likesHeroTag}>
                <Ionicons name="sparkles" size={12} color="#FF6B8B" style={{ marginRight: 4 }} />
                <Text style={styles.likesHeroTagText}>INCOMING ADMIRERS</Text>
              </View>
              <Text style={styles.likesHeroTitle}>People who liked you</Text>
              <Text style={styles.likesHeroDesc}>
                Review their profiles and read the opening notes they sent. Swipe right to match and start chatting!
              </Text>
            </View>

            {incomingLikes.length === 0 ? (
              <View style={styles.emptyLikesContainer}>
                <PremiumEmoji name="custom_dating" size={44} />
                <Text style={styles.emptyLikesTitle}>No new likes right now</Text>
                <Text style={styles.emptyLikesDesc}>
                  Keep active in the Discover tab or join activities on the radar to get discovered!
                </Text>
              </View>
            ) : (
              incomingLikes.map((like) => {
                const user = like.fromUser;
                return (
                  <View key={like.id} style={styles.likeCard}>
                    {/* Header: Photo & User info */}
                    <View style={styles.likeCardHeader}>
                      <Image source={{ uri: user.avatar }} style={styles.likeAvatar} />
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={styles.likeUserName}>{user.name}, {user.age}</Text>
                          {user.verified && (
                            <Ionicons
                              name="checkmark-circle"
                              size={16}
                              color="#38BDF8"
                              style={{ marginLeft: 4 }}
                            />
                          )}
                        </View>
                        <Text style={styles.likeUserMeta}>{user.occupation} • {user.distance}</Text>
                        <View style={styles.likeMbtiRow}>
                          <Text style={styles.likeMbtiText}>{user.mbti}</Text>
                          <Text style={styles.likeCompatText}>{user.compatibilityScore}% Match</Text>
                        </View>
                      </View>
                    </View>

                    {/* Intro Comment / Note */}
                    {like.comment && (
                      <View style={styles.likeCommentBubble}>
                        <View style={styles.bubbleTag}>
                          <Ionicons name="chatbubble-ellipses" size={12} color="#FF2E63" style={{ marginRight: 4 }} />
                          <Text style={styles.bubbleTagText}>THEIR INTRO MESSAGE</Text>
                        </View>
                        <Text style={styles.bubbleContent}>"{like.comment}"</Text>
                      </View>
                    )}

                    {/* Target Photo or Prompt */}
                    {like.targetItem && (
                      <View style={styles.targetPreviewItem}>
                        <Text style={styles.targetItemHeader}>
                          LIKED YOUR {like.targetItem.type.toUpperCase()}:
                        </Text>
                        {like.targetItem.type === 'photo' ? (
                          <View style={styles.targetPhotoRow}>
                            <Image source={{ uri: like.targetItem.content }} style={styles.targetPhotoThumb} />
                            <Text style={styles.targetPhotoCaption}>{like.targetItem.label}</Text>
                          </View>
                        ) : (
                          <Text style={styles.targetPromptText}>"{like.targetItem.content}"</Text>
                        )}
                      </View>
                    )}

                    {/* Decision Action Buttons */}
                    <View style={styles.likeDecisionRow}>
                      <TouchableOpacity
                        style={styles.dismissLikeBtn}
                        onPress={() => rejectIncomingLike(like.id)}
                        activeOpacity={0.8}
                      >
                        <Ionicons name="close" size={20} color="#94A3B8" style={{ marginRight: 4 }} />
                        <Text style={styles.dismissLikeText}>Pass</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.acceptLikeBtn}
                        onPress={() => handleAcceptLike(like.id)}
                        activeOpacity={0.85}
                      >
                        <PremiumEmoji name="custom_dating" size={18} style={{ marginRight: 6 }} />
                        <Text style={styles.acceptLikeText}>Match & Chat</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })
            )}

            <View style={{ height: 40 }} />
          </ScrollView>
        )}

        {/* TAB 3: MATCHES (Mutual Connections) */}
        {activeTab === 'matches' && (
          <ScrollView contentContainerStyle={styles.matchesScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.matchesHero}>
              <Text style={styles.matchesHeroTitle}>Mutual Connections</Text>
              <Text style={styles.matchesHeroDesc}>
                You both expressed mutual interest. Break the ice and arrange your first real-life hangout!
              </Text>
            </View>

            {matches.length === 0 ? (
              <View style={styles.emptyLikesContainer}>
                <Ionicons name="chatbubbles-outline" size={48} color="#64748B" style={{ marginBottom: 12 }} />
                <Text style={styles.emptyLikesTitle}>No matches yet</Text>
                <Text style={styles.emptyLikesDesc}>
                  Swipe right on profiles you like or check the Liked You tab to create connections!
                </Text>
              </View>
            ) : (
              matches.map((m) => {
                const u = m.user;
                return (
                  <TouchableOpacity
                    key={m.id}
                    style={styles.matchItemCard}
                    onPress={() => handleStartChatWithMatch(u)}
                    activeOpacity={0.85}
                  >
                    <Image source={{ uri: u.avatar }} style={styles.matchAvatar} />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={styles.matchName}>{u.name}, {u.age}</Text>
                        <Text style={styles.matchTime}>{m.matchedAt}</Text>
                      </View>
                      <Text style={styles.matchMbti}>{u.mbti} • {u.compatibilityScore}% Compatibility</Text>
                      <Text style={styles.matchLastMsg} numberOfLines={1}>
                        {m.initialComment || 'Tap to open chat and send an opening message'}
                      </Text>
                    </View>
                    <View style={styles.chatArrow}>
                      <Ionicons name="chatbubble" size={16} color="#A855F7" />
                    </View>
                  </TouchableOpacity>
                );
              })
            )}

            <View style={{ height: 40 }} />
          </ScrollView>
        )}
      </View>

      {/* Like with Comment Modal (Hinge style) */}
      <LikeCommentModal
        visible={commentModalVisible}
        profile={targetProfile}
        targetItem={targetItem}
        onClose={() => setCommentModalVisible(false)}
        onSubmit={handleSendLikeWithComment}
      />

      {/* Mutual Match Celebration Modal */}
      <MutualMatchModal
        visible={!!matchCelebrationProfile}
        matchedProfile={matchCelebrationProfile}
        initialComment={
          matches.find((m) => m.user.id === matchCelebrationProfile?.id)?.initialComment
        }
        onSendMessage={handleStartChatWithMatch}
        onKeepSwiping={() => setMatchCelebrationProfile(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 56 : 48,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF2E63',
    marginRight: 5,
  },
  headerSubtitle: {
    color: '#FF2E63',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  likesCountBadge: {
    backgroundColor: 'rgba(255, 46, 99, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.35)',
  },
  likesCountText: {
    color: '#FF6B8B',
    fontSize: 11,
    fontWeight: '800',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: '#0C0E17',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    gap: 8,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: Radii.full,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  tabBtnActive: {
    backgroundColor: '#16192A',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  tabText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  tabBadge: {
    backgroundColor: '#FF2E63',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
    paddingHorizontal: 4,
  },
  tabBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  contentArea: {
    flex: 1,
  },
  likesScroll: {
    padding: Spacing.lg,
  },
  likesHeroBanner: {
    backgroundColor: '#161324',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.25)',
    marginBottom: Spacing.lg,
  },
  likesHeroTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  likesHeroTagText: {
    color: '#FF6B8B',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  likesHeroTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 4,
  },
  likesHeroDesc: {
    color: '#94A3B8',
    fontSize: 12,
    lineHeight: 17,
  },
  likeCard: {
    backgroundColor: '#121524',
    borderRadius: Radii.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: Spacing.md,
  },
  likeCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  likeAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#FF2E63',
  },
  likeUserName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  likeUserMeta: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 1,
  },
  likeMbtiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  likeMbtiText: {
    color: '#E9D5FF',
    fontSize: 10,
    fontWeight: '800',
  },
  likeCompatText: {
    color: '#FF6B8B',
    fontSize: 10,
    fontWeight: '800',
  },
  likeCommentBubble: {
    backgroundColor: 'rgba(255, 46, 99, 0.08)',
    borderRadius: Radii.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.25)',
  },
  bubbleTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  bubbleTagText: {
    color: '#FF2E63',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  bubbleContent: {
    color: '#FFFFFF',
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  targetPreviewItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: Radii.md,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
  },
  targetItemHeader: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  targetPhotoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  targetPhotoThumb: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: 8,
  },
  targetPhotoCaption: {
    color: '#CBD5E1',
    fontSize: 11,
    flex: 1,
  },
  targetPromptText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontStyle: 'italic',
  },
  likeDecisionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dismissLikeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: 12,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  dismissLikeText: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '700',
  },
  acceptLikeBtn: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF2E63',
    paddingVertical: 12,
    borderRadius: Radii.full,
    shadowColor: '#FF2E63',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 4,
  },
  acceptLikeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  emptyLikesContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: Spacing.xl,
  },
  emptyLikesTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 12,
    marginBottom: 6,
  },
  emptyLikesDesc: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  matchesScroll: {
    padding: Spacing.lg,
  },
  matchesHero: {
    marginBottom: Spacing.md,
  },
  matchesHeroTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 4,
  },
  matchesHeroDesc: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 18,
  },
  matchItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121524',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 10,
  },
  matchAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: '#A855F7',
  },
  matchName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  matchTime: {
    color: '#64748B',
    fontSize: 11,
  },
  matchMbti: {
    color: '#E9D5FF',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  matchLastMsg: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 3,
  },
  chatArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
