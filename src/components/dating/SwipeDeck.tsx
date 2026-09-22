import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DatingProfile } from '../../types/dating';
import { DatingCard } from './DatingCard';
import { Radii, Spacing } from '../../theme';
import PremiumEmoji from '../PremiumEmoji';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;
const SWIPE_OUT_DURATION = 240;

interface SwipeDeckProps {
  profiles: DatingProfile[];
  onSwipeLeft: (profile: DatingProfile) => void;
  onSwipeRight: (
    profile: DatingProfile,
    comment?: string,
    targetItem?: { type: 'photo' | 'prompt'; content: string; label?: string }
  ) => void;
  onUndo: () => void;
  canUndo: boolean;
  onOpenLikeCommentModal: (
    profile: DatingProfile,
    targetItem?: { type: 'photo' | 'prompt'; content: string; label?: string }
  ) => void;
  onResetDeck: () => void;
}

export const SwipeDeck: React.FC<SwipeDeckProps> = ({
  profiles,
  onSwipeLeft,
  onSwipeRight,
  onUndo,
  canUndo,
  onOpenLikeCommentModal,
  onResetDeck,
}) => {
  const pan = useRef(new Animated.ValueXY()).current;
  const [selectedTarget, setSelectedTarget] = useState<{
    type: 'photo' | 'prompt';
    content: string;
    label?: string;
  } | null>(null);

  const currentProfile = profiles[0];
  const nextProfile = profiles[1];

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gesture) => {
        // Only claim pan responder if horizontal movement is significant
        return Math.abs(gesture.dx) > 15 && Math.abs(gesture.dx) > Math.abs(gesture.dy);
      },
      onPanResponderMove: (_, gesture) => {
        pan.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > SWIPE_THRESHOLD) {
          forceSwipe('right');
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          forceSwipe('left');
        } else {
          resetPosition();
        }
      },
    })
  ).current;

  const forceSwipe = (direction: 'right' | 'left') => {
    const x = direction === 'right' ? SCREEN_WIDTH + 100 : -SCREEN_WIDTH - 100;
    Animated.timing(pan, {
      toValue: { x, y: 0 },
      duration: SWIPE_OUT_DURATION,
      useNativeDriver: false,
    }).start(() => {
      onSwipeComplete(direction);
    });
  };

  const onSwipeComplete = (direction: 'right' | 'left') => {
    if (!currentProfile) return;
    pan.setValue({ x: 0, y: 0 });
    setSelectedTarget(null);

    if (direction === 'right') {
      onSwipeRight(currentProfile, undefined, selectedTarget || undefined);
    } else {
      onSwipeLeft(currentProfile);
    }
  };

  const resetPosition = () => {
    Animated.spring(pan, {
      toValue: { x: 0, y: 0 },
      friction: 5,
      useNativeDriver: false,
    }).start();
  };

  const rotate = pan.x.interpolate({
    inputRange: [-SCREEN_WIDTH * 1.5, 0, SCREEN_WIDTH * 1.5],
    outputRange: ['-18deg', '0deg', '18deg'],
  });

  const likeOpacity = pan.x.interpolate({
    inputRange: [10, SCREEN_WIDTH / 3.5],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = pan.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 3.5, -10],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  if (!currentProfile) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconAura}>
          <PremiumEmoji name="custom_dating" size={48} glowing glowColor="#FF2E63" />
        </View>
        <Text style={styles.emptyTitle}>You've Discovered Everyone!</Text>
        <Text style={styles.emptySubtitle}>
          Check back soon for new profiles or review the people who already liked you in the "Liked You" tab.
        </Text>
        <TouchableOpacity style={styles.resetBtn} onPress={onResetDeck} activeOpacity={0.85}>
          <Ionicons name="refresh" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
          <Text style={styles.resetBtnText}>Explore Profiles Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Deck container */}
      <View style={styles.cardsArea}>
        {/* Next Card underneath */}
        {nextProfile && (
          <View style={[styles.cardWrapper, styles.nextCardWrapper]}>
            <DatingCard profile={nextProfile} scrollable={false} />
          </View>
        )}

        {/* Current Active Card with PanResponder */}
        <Animated.View
          style={[
            styles.cardWrapper,
            {
              transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }],
            },
          ]}
          {...panResponder.panHandlers}
        >
          {/* LIKE Overlay Stamp */}
          <Animated.View style={[styles.stampContainer, styles.likeStamp, { opacity: likeOpacity }]}>
            <Text style={styles.likeStampText}>LIKE</Text>
          </Animated.View>

          {/* NOPE Overlay Stamp */}
          <Animated.View style={[styles.stampContainer, styles.nopeStamp, { opacity: nopeOpacity }]}>
            <Text style={styles.nopeStampText}>NOPE</Text>
          </Animated.View>

          <DatingCard
            profile={currentProfile}
            onLikeItem={(target) => {
              setSelectedTarget(target);
              onOpenLikeCommentModal(currentProfile, target);
            }}
            scrollable={true}
          />
        </Animated.View>
      </View>

      {/* Floating Bottom Control Bar */}
      <View style={styles.actionBar}>
        {/* 1. Undo Button */}
        <TouchableOpacity
          style={[styles.actionBtn, styles.undoBtn, !canUndo && styles.btnDisabled]}
          onPress={onUndo}
          disabled={!canUndo}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-undo" size={20} color={canUndo ? '#F59E0B' : '#475569'} />
        </TouchableOpacity>

        {/* 2. Pass Button (NOPE) */}
        <TouchableOpacity
          style={[styles.actionBtn, styles.passBtn]}
          onPress={() => forceSwipe('left')}
          activeOpacity={0.75}
        >
          <Ionicons name="close" size={32} color="#EF4444" />
        </TouchableOpacity>

        {/* 3. Like with Comment (Hinge style message) */}
        <TouchableOpacity
          style={[styles.actionBtn, styles.commentLikeBtn]}
          onPress={() => onOpenLikeCommentModal(currentProfile, selectedTarget || undefined)}
          activeOpacity={0.8}
        >
          <Ionicons name="chatbubble-ellipses" size={24} color="#A855F7" />
        </TouchableOpacity>

        {/* 4. Direct Like (Right swipe) */}
        <TouchableOpacity
          style={[styles.actionBtn, styles.likeBtn]}
          onPress={() => forceSwipe('right')}
          activeOpacity={0.85}
        >
          <PremiumEmoji name="custom_dating" size={32} glowing glowColor="#FF2E63" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardsArea: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    position: 'relative',
    marginTop: Spacing.xs,
  },
  cardWrapper: {
    width: SCREEN_WIDTH - Spacing.lg * 2,
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
  nextCardWrapper: {
    transform: [{ scale: 0.95 }, { translateY: 10 }],
    opacity: 0.6,
  },
  stampContainer: {
    position: 'absolute',
    top: 50,
    zIndex: 100,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: Radii.md,
    borderWidth: 3,
  },
  likeStamp: {
    left: 28,
    borderColor: '#10B981',
    transform: [{ rotate: '-18deg' }],
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  likeStampText: {
    color: '#10B981',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
  },
  nopeStamp: {
    right: 28,
    borderColor: '#EF4444',
    transform: [{ rotate: '18deg' }],
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  nopeStampText: {
    color: '#EF4444',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
  },
  actionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: Spacing.md,
    width: '100%',
  },
  actionBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  undoBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#16192A',
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  btnDisabled: {
    opacity: 0.35,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  passBtn: {
    width: 60,
    height: 60,
    backgroundColor: '#1E1424',
    borderColor: 'rgba(239, 68, 68, 0.4)',
    shadowColor: '#EF4444',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  commentLikeBtn: {
    width: 50,
    height: 50,
    backgroundColor: '#1C152E',
    borderColor: 'rgba(168, 85, 247, 0.4)',
    shadowColor: '#A855F7',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  likeBtn: {
    width: 66,
    height: 66,
    backgroundColor: '#261224',
    borderColor: 'rgba(255, 46, 99, 0.5)',
    shadowColor: '#FF2E63',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 5,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: 40,
  },
  emptyIconAura: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 46, 99, 0.12)',
    borderWidth: 2,
    borderColor: 'rgba(255, 46, 99, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.xl,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF2E63',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: Radii.full,
    shadowColor: '#FF2E63',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 4,
  },
  resetBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
