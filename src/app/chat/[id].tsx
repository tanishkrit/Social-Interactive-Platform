import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useChatStore } from '../../store/useChatStore';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors } from '../../theme/colors';
import { Spacing, Radii } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const rooms = useChatStore((s) => s.rooms);
  const messagesMap = useChatStore((s) => s.messages);
  const sendMessage = useChatStore((s) => s.sendMessage);
  const unveilBlindDate = useChatStore((s) => s.unveilBlindDate);
  const currentAuthUser = useAuthStore((s) => s.user);

  const room = rooms.find((r) => r.id === id);
  const messages = room ? messagesMap[room.id] || [] : [];

  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Auto scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 150);
  }, [messages.length]);

  const handleSend = () => {
    if (!room || !inputText.trim()) return;
    sendMessage(room.id, inputText);
    setInputText('');
  };

  const handleUnveil = () => {
    if (!room) return;
    unveilBlindDate(room.id);
  };

  if (!room) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Chat room not found</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const modeConfig = room.mode ? Colors.modes[room.mode] : null;
  const isBlindDate = room.type === 'blind_date';

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
      >
        {/* Chat Room Top Navigation Bar */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBackBtn}>
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerUserRow}
            activeOpacity={0.8}
            onPress={() => {
              const other = room.participants.find((p) => p.id !== currentAuthUser?.id) || room.participants[0];
              if (other) {
                router.push(`/user/${other.username || other.id}` as any);
              }
            }}
          >
            <Image
              source={{
                uri: isBlindDate && !room.blindDateUnveiled
                  ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80'
                  : room.avatar,
              }}
              style={styles.headerAvatar}
            />
            <View style={styles.headerTitleCol}>
              <View style={styles.headerNameContainer}>
                <Text style={styles.headerTitle} numberOfLines={1}>
                  {room.title}
                </Text>
                {modeConfig && (
                  <PremiumEmoji name={modeConfig.emoji} size={15} style={{ marginLeft: 6 }} />
                )}
              </View>
              <Text style={styles.headerSubtitle} numberOfLines={1}>
                {room.subtitle || (room.type === 'squad' ? `${room.participants.length} members · Tap to view` : 'Tap to view profile')}
              </Text>
            </View>
          </TouchableOpacity>

          <View style={styles.headerRightPlaceholder} />
        </View>

        {/* Pinned Activity Squad Card (If Squad Chat) */}
        {room.pinnedActivityTitle && (
          <View style={styles.pinnedHangoutBanner}>
            <LinearGradient
              colors={['#191E33', '#101424']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.pinnedGradient}
            >
              <View style={styles.pinnedLeft}>
                <View style={styles.pinnedBadge}>
                  <Text style={styles.pinnedBadgeText}>PINNED HANGOUT</Text>
                </View>
                <Text style={styles.pinnedTitle} numberOfLines={1}>
                  {room.pinnedActivityTitle}
                </Text>
                <Text style={styles.pinnedDetails} numberOfLines={1}>
                  📍 {room.pinnedActivityVenue} • ⏰ {room.pinnedActivityTime}
                </Text>
              </View>

              {/* Roster avatars */}
              <View style={styles.rosterStack}>
                {room.participants.slice(0, 3).map((p, idx) => (
                  <TouchableOpacity
                    key={p.id}
                    onPress={() => router.push(`/user/${p.username || p.id}` as any)}
                    activeOpacity={0.8}
                  >
                    <Image
                      source={{ uri: p.avatar }}
                      style={[styles.rosterAvatar, { marginLeft: idx === 0 ? 0 : -8 }]}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </LinearGradient>
          </View>
        )}

        {/* Blind Date Mystery Banner (If Blind Date) */}
        {isBlindDate && !room.blindDateUnveiled && (
          <View style={styles.mysteryUnveilBanner}>
            <LinearGradient
              colors={['#3B1261', '#1C0830']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.mysteryGradient}
            >
              <View style={styles.mysteryLeft}>
                <Text style={styles.mysteryTitle}>👀 Blind Date Mode Active</Text>
                <Text style={styles.mysteryDesc}>
                  Chat anonymously. Both users must tap Unveil to reveal profile photos.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.unveilBtn}
                onPress={handleUnveil}
                activeOpacity={0.85}
              >
                <Text style={styles.unveilBtnText}>Unveil ✨</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}

        {/* Messages Stream */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesScroll}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => {
            if (msg.isSystem) {
              return (
                <View key={msg.id} style={styles.systemMessageContainer}>
                  <Text style={styles.systemMessageText}>{msg.text}</Text>
                  <Text style={styles.systemMessageTime}>{msg.timestamp}</Text>
                </View>
              );
            }

            const isMe =
              msg.senderId === currentAuthUser?.id ||
              msg.senderId === 'usr-current' ||
              msg.senderName === 'You';

            return (
              <View
                key={msg.id}
                style={[
                  styles.messageRow,
                  isMe ? styles.messageRowMe : styles.messageRowOther,
                ]}
              >
                {!isMe && (
                  <TouchableOpacity
                    onPress={() => router.push(`/user/${msg.senderUsername || msg.senderId}` as any)}
                    activeOpacity={0.8}
                  >
                    <Image source={{ uri: msg.senderAvatar }} style={styles.bubbleAvatar} />
                  </TouchableOpacity>
                )}

                <View style={styles.bubbleContainer}>
                  {/* Sender Name & Username Handle (Crucial for unique handle visibility!) */}
                  {!isMe && (
                    <TouchableOpacity
                      style={styles.senderHeader}
                      onPress={() => router.push(`/user/${msg.senderUsername || msg.senderId}` as any)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.senderName}>{msg.senderName}</Text>
                      <Text style={styles.senderUsername}>
                        {msg.senderUsername.startsWith('@')
                          ? msg.senderUsername
                          : `@${msg.senderUsername}`}
                      </Text>
                    </TouchableOpacity>
                  )}

                  <View
                    style={[
                      styles.bubble,
                      isMe ? styles.bubbleMe : styles.bubbleOther,
                    ]}
                  >
                    <Text style={styles.bubbleText}>{msg.text}</Text>
                  </View>

                  <Text
                    style={[
                      styles.bubbleTime,
                      isMe ? styles.bubbleTimeMe : styles.bubbleTimeOther,
                    ]}
                  >
                    {msg.timestamp}
                  </Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Message Input Bar */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.chatInput}
              placeholder="Send message..."
              placeholderTextColor="#64748B"
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSend}
              returnKeyType="send"
            />

            <TouchableOpacity
              style={[
                styles.sendButton,
                inputText.trim() ? styles.sendButtonActive : styles.sendButtonDisabled,
              ]}
              onPress={handleSend}
              disabled={!inputText.trim()}
              activeOpacity={0.8}
            >
              <Ionicons
                name="arrow-up"
                size={18}
                color={inputText.trim() ? '#FFFFFF' : '#64748B'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    backgroundColor: '#0A0D18',
  },
  headerBackBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  headerUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    borderWidth: 1.5,
    borderColor: '#6366F1',
    marginRight: 10,
  },
  headerTitleCol: {
    flex: 1,
  },
  headerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 1,
  },
  headerRightPlaceholder: {
    width: 24,
  },
  pinnedHangoutBanner: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    borderRadius: Radii.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
  },
  pinnedGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pinnedLeft: {
    flex: 1,
  },
  pinnedBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 2,
  },
  pinnedBadgeText: {
    color: '#818CF8',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  pinnedTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  pinnedDetails: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 1,
  },
  rosterStack: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  rosterAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#101424',
  },
  mysteryUnveilBanner: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    borderRadius: Radii.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#A855F7',
  },
  mysteryGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  mysteryLeft: {
    flex: 1,
    marginRight: 10,
  },
  mysteryTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  mysteryDesc: {
    color: '#D8B4FE',
    fontSize: 11,
    marginTop: 2,
  },
  unveilBtn: {
    backgroundColor: '#8A2BE2',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.full,
    shadowColor: '#8A2BE2',
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4,
  },
  unveilBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  messagesScroll: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: 12,
  },
  systemMessageContainer: {
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginVertical: 4,
    maxWidth: '88%',
    alignItems: 'center',
  },
  systemMessageText: {
    color: '#CBD5E1',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
  systemMessageTime: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  messageRowMe: {
    justifyContent: 'flex-end',
  },
  messageRowOther: {
    justifyContent: 'flex-start',
  },
  bubbleAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
    marginTop: 4,
  },
  bubbleContainer: {
    maxWidth: '76%',
  },
  senderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
    gap: 6,
  },
  senderName: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '700',
  },
  senderUsername: {
    color: '#6366F1',
    fontSize: 11,
    fontWeight: '600',
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radii.lg,
  },
  bubbleMe: {
    backgroundColor: '#6366F1',
    borderBottomRightRadius: 2,
  },
  bubbleOther: {
    backgroundColor: '#171B2D',
    borderBottomLeftRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
  },
  bubbleText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 19,
  },
  bubbleTime: {
    fontSize: 10,
    marginTop: 3,
  },
  bubbleTimeMe: {
    color: '#94A3B8',
    alignSelf: 'flex-end',
  },
  bubbleTimeOther: {
    color: '#64748B',
    alignSelf: 'flex-start',
  },
  inputContainer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: '#0A0D18',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141726',
    borderRadius: Radii.full,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 8 : 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  chatInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    paddingVertical: 6,
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  sendButtonActive: {
    backgroundColor: '#6366F1',
  },
  sendButtonDisabled: {
    backgroundColor: '#1E2235',
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  notFoundText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: Spacing.lg,
  },
  backBtn: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: Radii.full,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
