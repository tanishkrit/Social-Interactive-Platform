import { create } from 'zustand';
import { DatingProfile, DatingLike, DatingMatch } from '../types/dating';
import {
  SEED_DATING_PROFILES,
  SEED_INCOMING_LIKES,
  SEED_DATING_MATCHES,
} from '../data/seedDating';
import { useChatStore } from './useChatStore';

interface DatingStoreState {
  discoverQueue: DatingProfile[];
  incomingLikes: DatingLike[];
  matches: DatingMatch[];
  sentLikes: DatingLike[];
  activeTab: 'discover' | 'likes' | 'matches';
  lastSwipedProfile: DatingProfile | null;
  matchCelebrationProfile: DatingProfile | null;

  // Actions
  setActiveTab: (tab: 'discover' | 'likes' | 'matches') => void;
  setMatchCelebrationProfile: (profile: DatingProfile | null) => void;
  swipeLeft: (profileId: string) => void;
  swipeRight: (
    profileId: string,
    comment?: string,
    targetItem?: { type: 'photo' | 'prompt'; content: string; label?: string }
  ) => void;
  acceptIncomingLike: (likeId: string) => { roomId: string; profile: DatingProfile } | null;
  rejectIncomingLike: (likeId: string) => void;
  undoLastSwipe: () => void;
  resetDeck: () => void;
}

export const useDatingStore = create<DatingStoreState>((set, get) => ({
  discoverQueue: SEED_DATING_PROFILES,
  incomingLikes: SEED_INCOMING_LIKES,
  matches: SEED_DATING_MATCHES,
  sentLikes: [],
  activeTab: 'discover',
  lastSwipedProfile: null,
  matchCelebrationProfile: null,

  setActiveTab: (tab) => set({ activeTab: tab }),

  setMatchCelebrationProfile: (profile) => set({ matchCelebrationProfile: profile }),

  swipeLeft: (profileId: string) => {
    const { discoverQueue } = get();
    const target = discoverQueue.find((p) => p.id === profileId);
    if (!target) return;

    set({
      discoverQueue: discoverQueue.filter((p) => p.id !== profileId),
      lastSwipedProfile: target,
    });
  },

  swipeRight: (profileId, comment, targetItem) => {
    const { discoverQueue, incomingLikes, matches } = get();
    const target = discoverQueue.find((p) => p.id === profileId);
    if (!target) return;

    // Check if this person was already in incomingLikes (Mutual Match!)
    const existingIncoming = incomingLikes.find((l) => l.fromUser.id === profileId);

    const newSentLike: DatingLike = {
      id: `like-${Date.now()}`,
      fromUser: target,
      toUserId: profileId,
      comment,
      targetItem,
      timestamp: 'Just now',
    };

    let updatedMatches = [...matches];
    let updatedIncoming = [...incomingLikes];
    let isMutual = false;

    if (existingIncoming || profileId === 'usr-chloe') {
      // Instant mutual match!
      isMutual = true;
      updatedIncoming = updatedIncoming.filter((l) => l.fromUser.id !== profileId);
      
      const newMatch: DatingMatch = {
        id: `match-${Date.now()}`,
        user: target,
        matchedAt: 'Just now',
        initialComment: comment || existingIncoming?.comment,
        isNew: true,
      };
      updatedMatches = [newMatch, ...updatedMatches];

      // Auto-start direct chat
      const roomId = useChatStore.getState().startDirectChat({
        id: target.id,
        name: target.name,
        username: target.username,
        avatar: target.avatar,
      });

      if (comment) {
        useChatStore.getState().sendMessage(roomId, `💌 Liked your profile: "${comment}"`);
      }
    }

    set({
      discoverQueue: discoverQueue.filter((p) => p.id !== profileId),
      sentLikes: [newSentLike, ...get().sentLikes],
      incomingLikes: updatedIncoming,
      matches: updatedMatches,
      lastSwipedProfile: target,
      matchCelebrationProfile: isMutual ? target : null,
    });
  },

  acceptIncomingLike: (likeId: string) => {
    const { incomingLikes, matches } = get();
    const like = incomingLikes.find((l) => l.id === likeId);
    if (!like) return null;

    const newMatch: DatingMatch = {
      id: `match-${Date.now()}`,
      user: like.fromUser,
      matchedAt: 'Just now',
      initialComment: like.comment,
      isNew: true,
    };

    // Auto-create chat room in useChatStore
    const roomId = useChatStore.getState().startDirectChat({
      id: like.fromUser.id,
      name: like.fromUser.name,
      username: like.fromUser.username,
      avatar: like.fromUser.avatar,
    });

    if (like.comment) {
      useChatStore.getState().sendMessage(roomId, `💌 ${like.fromUser.name}: "${like.comment}"`);
    }

    set({
      incomingLikes: incomingLikes.filter((l) => l.id !== likeId),
      matches: [newMatch, ...matches],
      matchCelebrationProfile: like.fromUser,
    });

    return { roomId, profile: like.fromUser };
  },

  rejectIncomingLike: (likeId: string) => {
    set((state) => ({
      incomingLikes: state.incomingLikes.filter((l) => l.id !== likeId),
    }));
  },

  undoLastSwipe: () => {
    const { lastSwipedProfile, discoverQueue } = get();
    if (!lastSwipedProfile) return;

    set({
      discoverQueue: [lastSwipedProfile, ...discoverQueue],
      lastSwipedProfile: null,
    });
  },

  resetDeck: () => {
    set({
      discoverQueue: SEED_DATING_PROFILES,
      lastSwipedProfile: null,
    });
  },
}));
