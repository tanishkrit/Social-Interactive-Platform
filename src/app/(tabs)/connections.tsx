import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useChatStore } from '../../store/useChatStore';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors } from '../../theme/colors';
import { Spacing, Radii } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';

type ChatFilterTab = 'all' | 'squad' | 'direct' | 'blind_date';

export default function ConnectionsScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const rooms = useChatStore((s) => s.rooms);
  const [activeTab, setActiveTab] = useState<ChatFilterTab>('all');

  const filteredRooms = rooms.filter((r) => {
    if (activeTab === 'all') return true;
    return r.type === activeTab;
  });

  const handleOpenRoom = (roomId: string) => {
    useChatStore.getState().setActiveRoomId(roomId);
    router.push({
      pathname: '/chat/[id]' as any,
      params: { id: roomId },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Messages & Squads</Text>
          <Text style={styles.subtitle}>Direct connections and confirmed activity rooms</Text>
        </View>
        <TouchableOpacity
          style={styles.newChatBtn}
          onPress={() => router.push('/' as any)}
          activeOpacity={0.8}
        >
          <Ionicons name="sparkles" size={16} color="#6366F1" />
        </TouchableOpacity>
      </View>

      {/* Segment Tabs */}
      <View style={styles.segmentContainer}>
        {(
          [
            { key: 'all', label: 'All' },
            { key: 'squad', label: 'Activity Squads' },
            { key: 'direct', label: 'Direct (1-on-1)' },
            { key: 'blind_date', label: 'Blind Date' },
          ] as const
        ).map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.segmentBtn, activeTab === tab.key && styles.segmentBtnActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text
              style={[styles.segmentText, activeTab === tab.key && styles.segmentTextActive]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {filteredRooms.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="chatbubbles-outline" size={48} color="#334155" />
            <Text style={styles.emptyTitle}>No active chats</Text>
            <Text style={styles.emptySubtitle}>
              RSVP to a hangout or message an activity host to start talking!
            </Text>
          </View>
        ) : (
          filteredRooms.map((room) => {
            const modeConfig = room.mode ? Colors.modes[room.mode] : null;

            return (
              <TouchableOpacity
                key={room.id}
                style={styles.roomItem}
                onPress={() => handleOpenRoom(room.id)}
                activeOpacity={0.85}
              >
                {/* Room Avatar */}
                <TouchableOpacity
                  style={styles.avatarWrapper}
                  activeOpacity={0.8}
                  onPress={() => {
                    if (room.type === 'direct' && room.participants.length > 0) {
                      const other = room.participants.find((p) => p.id !== user?.id) || room.participants[0];
                      router.push(`/user/${other.username || other.id}` as any);
                    } else {
                      handleOpenRoom(room.id);
                    }
                  }}
                >
                  <Image source={{ uri: room.avatar }} style={styles.roomAvatar} />
                  {modeConfig && (
                    <View
                      style={[
                        styles.modeIndicatorDot,
                        { backgroundColor: modeConfig.primary },
                      ]}
                    >
                      <PremiumEmoji name={modeConfig.emoji} size={11} />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Content */}
                <View style={styles.roomContent}>
                  <View style={styles.roomTopRow}>
                    <Text style={styles.roomTitle} numberOfLines={1}>
                      {room.title}
                    </Text>
                    <Text style={styles.timestamp}>
                      {room.lastMessage?.timestamp || 'Now'}
                    </Text>
                  </View>

                  {room.subtitle && (
                    <Text style={styles.roomSubtitle} numberOfLines={1}>
                      {room.subtitle}
                    </Text>
                  )}

                  <View style={styles.lastMsgRow}>
                    <Text style={styles.lastMsgText} numberOfLines={1}>
                      {room.lastMessage?.senderName ? (
                        <Text style={{ fontWeight: '600', color: '#CBD5E1' }}>
                          {room.lastMessage.senderName}:{' '}
                        </Text>
                      ) : null}
                      {room.lastMessage?.text || 'No messages yet'}
                    </Text>

                    {room.unreadCount > 0 && (
                      <View style={styles.unreadBadge}>
                        <Text style={styles.unreadCountText}>{room.unreadCount}</Text>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  newChatBtn: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    backgroundColor: '#141724',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: 8,
  },
  segmentBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.full,
    backgroundColor: '#111422',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  segmentBtnActive: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#6366F1',
  },
  segmentText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  roomItem: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  roomAvatar: {
    width: 52,
    height: 52,
    borderRadius: Radii.full,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modeIndicatorDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#07080C',
  },
  roomContent: {
    flex: 1,
  },
  roomTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  roomTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  timestamp: {
    color: '#64748B',
    fontSize: 11,
  },
  roomSubtitle: {
    color: '#6366F1',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  lastMsgRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMsgText: {
    color: '#94A3B8',
    fontSize: 13,
    flex: 1,
    marginRight: 8,
  },
  unreadBadge: {
    backgroundColor: '#6366F1',
    borderRadius: Radii.full,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  unreadCountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
  },
  emptySubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
  },
});
