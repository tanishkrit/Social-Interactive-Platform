import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { LuxuryDark, MODE_CONFIGS, Spacing, Radius } from '../theme';
import { useAppStore } from '../store/useAppStore';

export default function ConnectionsScreen() {
  const { invites, acceptInvite, declineInvite, blindDate, advanceBlindDateStage } = useAppStore();
  const [activeTab, setActiveTab] = useState<'invites' | 'squads'>('invites');

  const pendingInvites = invites.filter((i) => i.status === 'pending');
  const acceptedInvites = invites.filter((i) => i.status === 'accepted');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>COMMUNITY & MATCHES</Text>
          <Text style={styles.headerTitle}>Connections</Text>
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabSwitcher}>
          <Pressable
            style={[styles.tabButton, activeTab === 'invites' && styles.activeTabButton]}
            onPress={() => setActiveTab('invites')}>
            <Text style={[styles.tabButtonText, activeTab === 'invites' && styles.activeTabText]}>
              Hangout Invites ({pendingInvites.length})
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tabButton, activeTab === 'squads' && styles.activeTabButton]}
            onPress={() => setActiveTab('squads')}>
            <Text style={[styles.tabButtonText, activeTab === 'squads' && styles.activeTabText]}>
              Active Squads & Chats
            </Text>
          </Pressable>
        </View>

        {/* Blind Date Mystery Portal Banner */}
        <View style={styles.blindDateCard}>
          <LinearGradient
            colors={['rgba(168, 85, 247, 0.25)', 'rgba(20, 16, 36, 0.95)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.blindDateInner}>
            <View style={styles.blindDateTop}>
              <View style={styles.blindDateBadge}>
                <Text style={styles.blindDateBadgeText}>👀 SECRET PORTAL</Text>
              </View>
              <Text style={styles.blindDateScore}>{blindDate.compatibilityScore}% Spark</Text>
            </View>
            <Text style={styles.blindDateTitle}>
              Anonymous Lounge with {blindDate.mysteryAlias}
            </Text>
            <Text style={styles.blindDateSub}>
              {blindDate.revealStage === 'mystery'
                ? 'Identity locked until you chat and both agree to reveal.'
                : blindDate.revealStage === 'chatting'
                ? 'Chatting active! Ready to unlock full profiles.'
                : 'Profiles unveiled! Enjoy your rendezvous.'}
            </Text>
            <Pressable
              style={styles.blindDateBtn}
              onPress={advanceBlindDateStage}>
              <Text style={styles.blindDateBtnText}>
                {blindDate.revealStage === 'unveiled' ? 'View Unveiled Profile' : 'Open Secret Chat'}
              </Text>
              <Ionicons name="arrow-forward" size={14} color="#A855F7" />
            </Pressable>
          </LinearGradient>
        </View>

        {activeTab === 'invites' ? (
          <>
            {/* Pending Invites */}
            <Text style={styles.sectionTitle}>Pending Requests</Text>
            {pendingInvites.length > 0 ? (
              pendingInvites.map((inv) => {
                const modeCfg = MODE_CONFIGS[inv.mode];
                return (
                  <View key={inv.id} style={styles.inviteCard}>
                    <View style={styles.inviteTop}>
                      <Image source={{ uri: inv.sender.avatar }} style={styles.senderAvatar} />
                      <View style={styles.senderInfo}>
                        <View style={styles.senderNameRow}>
                          <Text style={styles.senderName}>
                            {inv.sender.name}, {inv.sender.age}
                          </Text>
                          {inv.sender.isVerified && (
                            <Ionicons name="checkmark-circle" size={14} color="#00D2FF" />
                          )}
                        </View>
                        <Text style={styles.targetActivityTitle} numberOfLines={1}>
                          re: {inv.activityTitle}
                        </Text>
                      </View>
                      <View style={[styles.modeTag, { backgroundColor: modeCfg.badgeBg }]}>
                        <Text style={[styles.modeTagText, { color: modeCfg.accent }]}>
                          {modeCfg.emoji}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.noteBox}>
                      <Text style={styles.noteText}>"{inv.note}"</Text>
                    </View>

                    <View style={styles.inviteActions}>
                      <Pressable
                        style={styles.declineBtn}
                        onPress={() => declineInvite(inv.id)}>
                        <Text style={styles.declineBtnText}>Decline</Text>
                      </Pressable>
                      <Pressable
                        style={styles.acceptBtn}
                        onPress={() => acceptInvite(inv.id)}>
                        <LinearGradient
                          colors={modeCfg.gradient}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.acceptGradient}>
                          <Ionicons name="checkmark" size={15} color="#FFFFFF" />
                          <Text style={styles.acceptBtnText}>Accept to Hangout</Text>
                        </LinearGradient>
                      </Pressable>
                    </View>
                  </View>
                );
              })
            ) : (
              <View style={styles.emptyCard}>
                <Ionicons name="mail-open-outline" size={32} color={LuxuryDark.textMuted} />
                <Text style={styles.emptyTitle}>No pending hangout requests</Text>
                <Text style={styles.emptySub}>
                  When other members ask to join your activities, they'll show up here.
                </Text>
              </View>
            )}

            {/* Accepted Invites */}
            {acceptedInvites.length > 0 && (
              <>
                <Text style={[styles.sectionTitle, { marginTop: Spacing.xl }]}>
                  Confirmed Hangouts ({acceptedInvites.length})
                </Text>
                {acceptedInvites.map((inv) => (
                  <View key={inv.id} style={styles.confirmedCard}>
                    <Image source={{ uri: inv.sender.avatar }} style={styles.confirmedAvatar} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.confirmedName}>{inv.sender.name}</Text>
                      <Text style={styles.confirmedActivity} numberOfLines={1}>
                        {inv.activityTitle}
                      </Text>
                    </View>
                    <View style={styles.confirmedStatus}>
                      <Ionicons name="checkmark-done" size={16} color="#10B981" />
                      <Text style={styles.confirmedStatusText}>Confirmed</Text>
                    </View>
                  </View>
                ))}
              </>
            )}
          </>
        ) : (
          /* Active Squads & Group Chats */
          <View style={styles.squadsList}>
            <View style={styles.chatRoomCard}>
              <View style={styles.chatRoomLeft}>
                <View style={[styles.chatAvatarBadge, { backgroundColor: '#FF007F' }]}>
                  <Text style={{ fontSize: 18 }}>🎉</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.chatRoomName}>Warehouse Techno Squad (Stage B)</Text>
                  <Text style={styles.chatRoomLastMsg}>Julian: Table is reserved, doors open at 11!</Text>
                </View>
              </View>
              <Text style={styles.chatTime}>12m</Text>
            </View>

            <View style={styles.chatRoomCard}>
              <View style={styles.chatRoomLeft}>
                <View style={[styles.chatAvatarBadge, { backgroundColor: '#FF9500' }]}>
                  <Text style={{ fontSize: 18 }}>🏆</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.chatRoomName}>Apex Padel Doubles</Text>
                  <Text style={styles.chatRoomLastMsg}>Liam: Fresh balls ready. Court #4 at 10 AM!</Text>
                </View>
              </View>
              <Text style={styles.chatTime}>1h</Text>
            </View>

            <View style={styles.chatRoomCard}>
              <View style={styles.chatRoomLeft}>
                <View style={[styles.chatAvatarBadge, { backgroundColor: '#00D2FF' }]}>
                  <Text style={{ fontSize: 18 }}>✈️</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.chatRoomName}>Big Sur Highway 1 Crew</Text>
                  <Text style={styles.chatRoomLastMsg}>Maya: Weather forecast is crystal clear for milky way!</Text>
                </View>
              </View>
              <Text style={styles.chatTime}>Yesterday</Text>
            </View>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: LuxuryDark.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  header: {
    marginBottom: Spacing.md,
  },
  headerSubtitle: {
    color: '#00D2FF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerTitle: {
    color: LuxuryDark.text,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tabSwitcher: {
    flexDirection: 'row',
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    padding: 4,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: Radius.sm,
  },
  activeTabButton: {
    backgroundColor: LuxuryDark.cardElevated,
  },
  tabButtonText: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  blindDateCard: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(168, 85, 247, 0.4)',
    marginBottom: Spacing.xl,
  },
  blindDateInner: {
    padding: Spacing.lg,
  },
  blindDateTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  blindDateBadge: {
    backgroundColor: 'rgba(168, 85, 247, 0.2)',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: Radius.xs,
  },
  blindDateBadgeText: {
    color: '#C084FC',
    fontSize: 10,
    fontWeight: '800',
  },
  blindDateScore: {
    color: '#FBBF24',
    fontSize: 12,
    fontWeight: '700',
  },
  blindDateTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 2,
  },
  blindDateSub: {
    color: '#D8B4FE',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: Spacing.md,
  },
  blindDateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radius.sm,
    gap: 6,
  },
  blindDateBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    color: LuxuryDark.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  inviteCard: {
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  inviteTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: Spacing.sm,
  },
  senderAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  senderInfo: {
    flex: 1,
  },
  senderNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  senderName: {
    color: LuxuryDark.text,
    fontSize: 14,
    fontWeight: '700',
  },
  targetActivityTitle: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    marginTop: 1,
  },
  modeTag: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTagText: {
    fontSize: 16,
  },
  noteBox: {
    backgroundColor: LuxuryDark.cardElevated,
    padding: Spacing.sm,
    borderRadius: Radius.sm,
    marginBottom: Spacing.md,
  },
  noteText: {
    color: '#D1D5DB',
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 18,
  },
  inviteActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  declineBtn: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: Radius.sm,
    backgroundColor: LuxuryDark.cardElevated,
  },
  declineBtnText: {
    color: LuxuryDark.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  acceptBtn: {
    flex: 1,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  acceptGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    gap: 6,
  },
  acceptBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.lg,
    padding: Spacing.xxl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    gap: 8,
  },
  emptyTitle: {
    color: LuxuryDark.text,
    fontSize: 15,
    fontWeight: '700',
  },
  emptySub: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    maxWidth: 240,
  },
  confirmedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: 12,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  confirmedAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  confirmedName: {
    color: LuxuryDark.text,
    fontSize: 14,
    fontWeight: '700',
  },
  confirmedActivity: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
  },
  confirmedStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  confirmedStatusText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '700',
  },
  squadsList: {
    gap: 10,
  },
  chatRoomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: LuxuryDark.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  chatRoomLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  chatAvatarBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatRoomName: {
    color: LuxuryDark.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  chatRoomLastMsg: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
  },
  chatTime: {
    color: LuxuryDark.textMuted,
    fontSize: 11,
  },
});
