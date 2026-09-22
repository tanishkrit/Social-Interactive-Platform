import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Animated,
  Easing,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBlindDateStore, RAPID_ICEBREAKERS } from '../../store/useBlindDateStore';
import { Spacing, Radii } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';

export default function SpeedChatScreen() {
  const router = useRouter();

  const {
    speedChatStatus,
    speedChatTimeLeft,
    currentPartner,
    speedChatMessages,
    currentIcebreakerIndex,
    userDecision,
    partnerDecision,
    unveiledChatRoomId,
    startSpeedChatMatch,
    sendSpeedChatMessage,
    tickTimer,
    nextIcebreaker,
    openDecisionModal,
    submitSpeedChatDecision,
    resetSpeedChat,
  } = useBlindDateStore();

  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  // Radar Pulse Animation
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const pulseOpacity = useRef(new Animated.Value(0.8)).current;

  // Start matching on mount if idle
  useEffect(() => {
    if (speedChatStatus === 'idle') {
      startSpeedChatMatch();
    }
  }, []);

  // Radar Animation Loop
  useEffect(() => {
    if (speedChatStatus === 'matching') {
      const loop = Animated.loop(
        Animated.parallel([
          Animated.timing(pulseAnim, {
            toValue: 2.2,
            duration: 1600,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseOpacity, {
            toValue: 0,
            duration: 1600,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      return () => loop.stop();
    }
  }, [speedChatStatus]);

  // 120-Second Countdown Interval
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (speedChatStatus === 'chatting') {
      interval = setInterval(() => {
        tickTimer();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [speedChatStatus]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [speedChatMessages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendSpeedChatMessage(inputText);
    setInputText('');
  };

  const handleExitEarly = () => {
    Alert.alert(
      'Exit Speed Chat?',
      'Leaving now will cancel this 2-minute conversation.',
      [
        { text: 'Stay', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: () => {
            resetSpeedChat();
            router.back();
          },
        },
      ]
    );
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Timer color indicator
  const getTimerColor = (sec: number) => {
    if (sec > 60) return '#10B981'; // Green
    if (sec > 25) return '#F59E0B'; // Amber
    return '#EF4444'; // Red urgency
  };

  const timerColor = getTimerColor(speedChatTimeLeft);
  const timerPercent = (speedChatTimeLeft / 120) * 100;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      {/* ======================================================== */}
      {/* 1. MATCHING RADAR SCREEN                                  */}
      {/* ======================================================== */}
      {speedChatStatus === 'matching' && (
        <View style={styles.matchingContainer}>
          <TouchableOpacity
            style={styles.matchingBackBtn}
            onPress={() => {
              resetSpeedChat();
              router.back();
            }}
          >
            <Ionicons name="close" size={24} color="#CBD5E1" />
          </TouchableOpacity>

          <View style={styles.radarWrapper}>
            <Animated.View
              style={[
                styles.pulseRing,
                {
                  transform: [{ scale: pulseAnim }],
                  opacity: pulseOpacity,
                },
              ]}
            />
            <View style={styles.radarCenterCircle}>
              <PremiumEmoji name="lightning" size={36} glowing glowColor="#EC4899" />
            </View>
          </View>

          <Text style={styles.matchingTitle}>Finding Anonymous Companion...</Text>
          <Text style={styles.matchingSub}>
            Scanning for rapid-fire speed daters nearby. Get ready for 120 seconds of pure personality!
          </Text>

          <View style={styles.matchingTagPill}>
            <View style={styles.liveGreenDot} />
            <Text style={styles.matchingTagText}>Anonymous • Real-Time • No Profile Bias</Text>
          </View>
        </View>
      )}

      {/* ======================================================== */}
      {/* 2. ACTIVE 2-MINUTE SPEED CHAT ARENA                      */}
      {/* ======================================================== */}
      {speedChatStatus === 'chatting' && currentPartner && (
        <View style={styles.chatArenaContainer}>
          {/* Top Timer Progress Bar */}
          <View style={styles.topProgressBarContainer}>
            <View
              style={[
                styles.topProgressBarFill,
                { width: `${timerPercent}%`, backgroundColor: timerColor },
              ]}
            />
          </View>

          {/* Arena Header */}
          <View style={styles.arenaHeader}>
            <TouchableOpacity onPress={handleExitEarly} style={styles.headerIconBtn}>
              <Ionicons name="close" size={20} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.headerPartnerInfo}>
              <View style={styles.partnerAvatarRing}>
                <Image
                  source={{ uri: currentPartner.veiledAvatar }}
                  style={styles.veiledAvatarImage}
                  blurRadius={14}
                />
                <View style={styles.headerLockOverlay}>
                  <Ionicons name="eye-off" size={10} color="#EC4899" />
                </View>
              </View>

              <View>
                <Text style={styles.headerPartnerName}>{currentPartner.pseudonym}</Text>
                <Text style={styles.headerPartnerMeta}>
                  {currentPartner.gender} • {currentPartner.vibeTags[0]}
                </Text>
              </View>
            </View>

            {/* Circular Timer Display */}
            <View style={[styles.timerBadge, { borderColor: timerColor }]}>
              <PremiumEmoji name="stopwatch" size={13} style={{ marginRight: 4 }} />
              <Text style={[styles.timerBadgeText, { color: timerColor }]}>
                {formatTimer(speedChatTimeLeft)}
              </Text>
            </View>

            <TouchableOpacity onPress={openDecisionModal} style={styles.decideEarlyBtn}>
              <PremiumEmoji name="lightning" size={13} style={{ marginRight: 3 }} />
              <Text style={styles.decideEarlyText}>Vote</Text>
            </TouchableOpacity>
          </View>

          {/* Icebreaker Banner */}
          <View style={styles.icebreakerCard}>
            <View style={styles.icebreakerHeaderRow}>
              <View style={styles.icebreakerTag}>
                <Text style={styles.icebreakerTagText}>RAPID ICEBREAKER</Text>
              </View>
              <TouchableOpacity onPress={nextIcebreaker} style={styles.shuffleBtn}>
                <PremiumEmoji name="dice" size={14} style={{ marginRight: 4 }} />
                <Text style={styles.shuffleText}>New Prompt</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.icebreakerQuestion}>
              {RAPID_ICEBREAKERS[currentIcebreakerIndex]}
            </Text>
          </View>

          {/* Chat Stream */}
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={styles.chatScrollContent}
            showsVerticalScrollIndicator={false}
          >
            {speedChatMessages.map((msg) => {
              if (msg.sender === 'system') {
                return (
                  <View key={msg.id} style={styles.systemMsgContainer}>
                    <Text style={styles.systemMsgText}>{msg.text}</Text>
                  </View>
                );
              }

              const isMe = msg.sender === 'me';
              return (
                <View
                  key={msg.id}
                  style={[
                    styles.messageBubbleRow,
                    isMe ? styles.messageBubbleRowMe : styles.messageBubbleRowPartner,
                  ]}
                >
                  <View
                    style={[
                      styles.messageBubble,
                      isMe ? styles.messageBubbleMe : styles.messageBubblePartner,
                    ]}
                  >
                    <Text style={styles.messageText}>{msg.text}</Text>
                    <Text
                      style={[
                        styles.messageTimestamp,
                        isMe ? { color: 'rgba(255,255,255,0.7)' } : { color: '#94A3B8' },
                      ]}
                    >
                      {msg.timestamp}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          {/* Chat Input Bar */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.chatInput}
              placeholder="Type quick reply before timer expires..."
              placeholderTextColor="#64748B"
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSend}
            />
            <TouchableOpacity
              style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim()}
            >
              <Ionicons name="arrow-up" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ======================================================== */}
      {/* 3. 2-MINUTE TIME'S UP DECISION MODAL                     */}
      {/* ======================================================== */}
      {speedChatStatus === 'decision' && currentPartner && (
        <View style={styles.decisionModalBackdrop}>
          <View style={styles.decisionCard}>
            <View style={styles.decisionEmojiBadge}>
              <PremiumEmoji name="stopwatch" size={42} glowing glowColor="#A855F7" />
            </View>

            <Text style={styles.decisionTitle}>2 Minutes Complete!</Text>
            <Text style={styles.decisionSub}>
              Did you feel the chemistry with <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>{currentPartner.pseudonym}</Text>?
            </Text>

            <View style={styles.decisionSummaryCard}>
              <Text style={styles.decisionSummaryText}>
                • Mutual <Text style={{ color: '#10B981', fontWeight: '800' }}>Yes</Text> unveils both profiles & creates a permanent direct chat.
              </Text>
              <Text style={styles.decisionSummaryText}>
                • Either <Text style={{ color: '#EF4444', fontWeight: '800' }}>No</Text> ends the chat with 100% privacy — no awkwardness.
              </Text>
            </View>

            <View style={styles.decisionButtonsRow}>
              <TouchableOpacity
                style={styles.decisionBtnNo}
                onPress={() => submitSpeedChatDecision('no')}
                activeOpacity={0.85}
              >
                <PremiumEmoji name="cross" size={20} style={{ marginRight: 6 }} />
                <Text style={styles.decisionBtnNoText}>Pass (No)</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.decisionBtnYes}
                onPress={() => submitSpeedChatDecision('yes')}
                activeOpacity={0.85}
              >
                <PremiumEmoji name="heart" size={20} style={{ marginRight: 6 }} />
                <Text style={styles.decisionBtnYesText}>Connect (Yes)</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* ======================================================== */}
      {/* 4. MUTUAL MATCH RESULT CELEBRATION                       */}
      {/* ======================================================== */}
      {speedChatStatus === 'matched' && currentPartner && (
        <View style={styles.resultContainer}>
          <View style={styles.celebrationCard}>
            <View style={{ alignItems: 'center', marginBottom: 12 }}>
              <PremiumEmoji name="party_popper" size={48} glowing glowColor="#10B981" />
            </View>
            <Text style={styles.sparkleHeading}>MUTUAL CHEMISTRY UNLOCKED</Text>
            <Text style={styles.matchTitle}>Both of you chose Yes!</Text>
            <Text style={styles.matchSub}>
              Identities unveiled. Your conversation moves to Direct Messages so you can keep chatting and plan a hangout.
            </Text>

            {/* Unveiled Profile Preview */}
            <View style={styles.unveiledPartnerCard}>
              <Image
                source={{ uri: currentPartner.realUser.avatar }}
                style={styles.unveiledAvatar}
              />
              <Text style={styles.unveiledName}>{currentPartner.realUser.name}</Text>
              <Text style={styles.unveiledHandle}>@{currentPartner.realUser.username}</Text>
              <Text style={styles.unveiledBio}>{currentPartner.realUser.bio}</Text>

              <View style={styles.unveiledVibePills}>
                {currentPartner.realUser.vibeTags.slice(0, 3).map((v) => (
                  <View key={v} style={styles.unveiledVibeTag}>
                    <Text style={styles.unveiledVibeText}>{v}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Actions */}
            <TouchableOpacity
              style={styles.openDirectChatBtn}
              onPress={() => {
                resetSpeedChat();
                router.replace('/(tabs)/connections' as any);
              }}
              activeOpacity={0.85}
            >
              <Ionicons name="chatbubbles" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.openDirectChatText}>Continue in Direct Messages</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.speedChatAgainBtn}
              onPress={startSpeedChatMatch}
              activeOpacity={0.8}
            >
              <PremiumEmoji name="lightning" size={16} style={{ marginRight: 6 }} />
              <Text style={styles.speedChatAgainText}>Speed Chat Another Person</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ======================================================== */}
      {/* 5. DECLINED RESULT PRIVACY SCREEN                        */}
      {/* ======================================================== */}
      {speedChatStatus === 'declined' && (
        <View style={styles.resultContainer}>
          <View style={styles.declinedCard}>
            <View style={styles.declinedIconCircle}>
              <PremiumEmoji name="sparkles" size={28} />
            </View>

            <Text style={styles.declinedTitle}>Connection Ended Privately</Text>
            <Text style={styles.declinedSub}>
              Zero pressure, zero awkwardness. Instant chemistry is rare and that’s what makes finding the right person exciting!
            </Text>

            <TouchableOpacity
              style={styles.meetNextPersonBtn}
              onPress={startSpeedChatMatch}
              activeOpacity={0.85}
            >
              <PremiumEmoji name="lightning" size={18} style={{ marginRight: 6 }} />
              <Text style={styles.meetNextPersonText}>Meet Next Person</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.exitToHubBtn}
              onPress={() => {
                resetSpeedChat();
                router.back();
              }}
            >
              <Text style={styles.exitToHubText}>Back to Blind Dating Hub</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  matchingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  matchingBackBtn: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 40,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#16192B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarWrapper: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: Spacing.xl,
  },
  pulseRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: '#EC4899',
    backgroundColor: 'rgba(236, 72, 153, 0.15)',
  },
  radarCenterCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1E1430',
    borderWidth: 2,
    borderColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#EC4899',
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 6,
  },
  matchingTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  matchingSub: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  matchingTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141727',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  liveGreenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 8,
  },
  matchingTagText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '700',
  },
  chatArenaContainer: {
    flex: 1,
  },
  topProgressBarContainer: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    width: '100%',
  },
  topProgressBarFill: {
    height: '100%',
  },
  arenaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: Platform.OS === 'ios' ? 50 : 36,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    backgroundColor: '#0C0E18',
  },
  headerIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#161928',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerPartnerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    marginLeft: 8,
  },
  partnerAvatarRing: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1.5,
    borderColor: '#EC4899',
  },
  veiledAvatarImage: {
    width: '100%',
    height: '100%',
  },
  headerLockOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#07080C',
    borderRadius: 6,
    padding: 1,
  },
  headerPartnerName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  headerPartnerMeta: {
    color: '#94A3B8',
    fontSize: 10,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1.5,
    marginRight: 6,
    backgroundColor: '#121422',
  },
  timerBadgeText: {
    fontSize: 12,
    fontWeight: '900',
  },
  decideEarlyBtn: {
    backgroundColor: 'rgba(236, 72, 153, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: '#EC4899',
  },
  decideEarlyText: {
    color: '#F472B6',
    fontSize: 11,
    fontWeight: '800',
  },
  icebreakerCard: {
    backgroundColor: '#161224',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(236, 72, 153, 0.25)',
  },
  icebreakerHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  icebreakerTag: {
    backgroundColor: 'rgba(236, 72, 153, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radii.full,
  },
  icebreakerTagText: {
    color: '#F472B6',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  shuffleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  shuffleText: {
    color: '#F472B6',
    fontSize: 10,
    fontWeight: '700',
  },
  icebreakerQuestion: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
  },
  chatScrollContent: {
    padding: Spacing.md,
    gap: 10,
  },
  systemMsgContainer: {
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.full,
    marginVertical: 4,
  },
  systemMsgText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '600',
  },
  messageBubbleRow: {
    flexDirection: 'row',
  },
  messageBubbleRowMe: {
    justifyContent: 'flex-end',
  },
  messageBubbleRowPartner: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.lg,
  },
  messageBubbleMe: {
    backgroundColor: '#6366F1',
    borderBottomRightRadius: 2,
  },
  messageBubblePartner: {
    backgroundColor: '#1E1B33',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderBottomLeftRadius: 2,
  },
  messageText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 19,
  },
  messageTimestamp: {
    fontSize: 9,
    marginTop: 3,
    alignSelf: 'flex-end',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    backgroundColor: '#0C0E18',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    gap: 8,
  },
  chatInput: {
    flex: 1,
    backgroundColor: '#141727',
    borderRadius: Radii.full,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: '#2D314A',
  },
  decisionModalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  decisionCard: {
    backgroundColor: '#141628',
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(236, 72, 153, 0.35)',
  },
  decisionEmojiBadge: {
    marginBottom: 8,
  },
  decisionTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 6,
  },
  decisionSub: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: Spacing.lg,
  },
  decisionSummaryCard: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 12,
    borderRadius: Radii.md,
    width: '100%',
    marginBottom: Spacing.xl,
    gap: 6,
  },
  decisionSummaryText: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 17,
  },
  decisionButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  decisionBtnNo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    paddingVertical: 14,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: '#EF4444',
    gap: 6,
  },
  decisionBtnNoText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '800',
  },
  decisionBtnYes: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EC4899',
    paddingVertical: 14,
    borderRadius: Radii.full,
    gap: 6,
    shadowColor: '#EC4899',
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 4,
  },
  decisionBtnYesText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  celebrationCard: {
    backgroundColor: '#16132D',
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EC4899',
  },
  sparkleHeading: {
    color: '#EC4899',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  matchTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8,
  },
  matchSub: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: Spacing.lg,
  },
  unveiledPartnerCard: {
    backgroundColor: '#111322',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    alignItems: 'center',
    width: '100%',
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  unveiledAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#EC4899',
  },
  unveiledName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  unveiledHandle: {
    color: '#EC4899',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  unveiledBio: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 8,
  },
  unveiledVibePills: {
    flexDirection: 'row',
    gap: 6,
  },
  unveiledVibeTag: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  unveiledVibeText: {
    color: '#CBD5E1',
    fontSize: 10,
    fontWeight: '600',
  },
  openDirectChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EC4899',
    paddingVertical: 15,
    borderRadius: Radii.full,
    width: '100%',
    marginBottom: 10,
    shadowColor: '#EC4899',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 4,
  },
  openDirectChatText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  speedChatAgainBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 12,
    borderRadius: Radii.full,
    width: '100%',
  },
  speedChatAgainText: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '700',
  },
  declinedCard: {
    backgroundColor: '#141625',
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  declinedIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  declinedTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  declinedSub: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: Spacing.xl,
  },
  meetNextPersonBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EC4899',
    paddingVertical: 15,
    borderRadius: Radii.full,
    width: '100%',
    marginBottom: 12,
    shadowColor: '#EC4899',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 4,
  },
  meetNextPersonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  exitToHubBtn: {
    paddingVertical: 10,
  },
  exitToHubText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
});
