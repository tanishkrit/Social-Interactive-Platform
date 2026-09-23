import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { GamingSquad } from '../data/gamingData';
import { useAppStore } from '../store/useAppStore';

interface Props {
  visible: boolean;
  squad: GamingSquad | null;
  onClose: () => void;
  onJoinAndRedirect: (squad: GamingSquad) => void;
  onOpenGroupChat: (squad: GamingSquad) => void;
}

export const SquadDetailModal: React.FC<Props> = ({
  visible,
  squad,
  onClose,
  onJoinAndRedirect,
  onOpenGroupChat,
}) => {
  const router = useRouter();
  const toggleJoin = useAppStore((s) => s.toggleJoinGamingSquad);

  if (!squad) return null;

  const isJoined = !!squad.isUserJoined;
  const isFull = squad.currentSpots >= squad.totalSpots;
  const spotsLeft = Math.max(0, squad.totalSpots - squad.currentSpots);
  const isLiveNow =
    squad.scheduledTime.toLowerCase().includes('now') ||
    squad.scheduledTime.toLowerCase().includes('right now');

  const handleLeaveSquad = () => {
    toggleJoin(squad.id);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Top Banner Cover */}
          <View style={styles.coverWrapper}>
            <Image source={{ uri: squad.gameCover }} style={styles.coverImage} />
            <View style={styles.imageOverlay} />

            {/* Close Button */}
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.8}>
              <Ionicons name="close" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Badges on Banner */}
            <View style={styles.bannerBadges}>
              <View
                style={[
                  styles.gameBadge,
                  { backgroundColor: squad.themeColor || '#00F59B' },
                ]}
              >
                <Text style={styles.gameBadgeText}>{squad.gameName.toUpperCase()}</Text>
              </View>
              <View style={styles.platformBadge}>
                <Ionicons name="hardware-chip-outline" size={12} color="#94A3B8" />
                <Text style={styles.platformBadgeText}>{squad.platform}</Text>
              </View>
            </View>

            {/* Banner Title Overlay */}
            <View style={styles.bannerTitleBox}>
              <Text style={styles.bannerSquadTitle} numberOfLines={2}>
                {squad.title}
              </Text>
            </View>
          </View>

          {/* Scrollable Content */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* ⏰ PROMINENT SESSION TIMING CARD */}
            <View
              style={[
                styles.timingCard,
                isLiveNow && styles.timingCardLive,
              ]}
            >
              <View style={styles.timingCardHeader}>
                <View style={styles.timingLeft}>
                  <View
                    style={[
                      styles.timingIconWrap,
                      isLiveNow && { backgroundColor: 'rgba(0, 245, 155, 0.15)' },
                    ]}
                  >
                    <Ionicons
                      name={isLiveNow ? 'flash' : 'time'}
                      size={20}
                      color={isLiveNow ? '#00F59B' : '#FBBF24'}
                    />
                  </View>
                  <View>
                    <Text style={styles.timingSubheader}>SESSION SCHEDULE & TIMING</Text>
                    <Text
                      style={[
                        styles.timingTitle,
                        isLiveNow && { color: '#00F59B' },
                      ]}
                    >
                      {squad.scheduledTime}
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    isLiveNow ? styles.statusBadgeLive : styles.statusBadgeScheduled,
                  ]}
                >
                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: isLiveNow ? '#00F59B' : '#FBBF24' },
                    ]}
                  />
                  <Text
                    style={[
                      styles.statusBadgeText,
                      { color: isLiveNow ? '#00F59B' : '#FBBF24' },
                    ]}
                  >
                    {isLiveNow ? 'LIVE LOBBY' : 'SCHEDULED'}
                  </Text>
                </View>
              </View>

              {/* Timing Metadata Row */}
              <View style={styles.timingDetailsGrid}>
                <View style={styles.timingDetailItem}>
                  <Ionicons name="hourglass-outline" size={13} color="#94A3B8" />
                  <Text style={styles.timingDetailText}>Est. 1.5 - 2 Hours</Text>
                </View>
                <View style={styles.timingDetailItem}>
                  <Ionicons name="chatbubbles-outline" size={13} color="#94A3B8" />
                  <Text style={styles.timingDetailText}>{squad.voiceReq}</Text>
                </View>
                <View style={styles.timingDetailItem}>
                  <Ionicons name="people-outline" size={13} color="#94A3B8" />
                  <Text style={styles.timingDetailText}>
                    {squad.currentSpots}/{squad.totalSpots} In Squad
                  </Text>
                </View>
              </View>

              <Text style={styles.timingNote}>
                {isLiveNow
                  ? '⚡ Host is waiting in the squad room right now! Join to receive lobby invite code.'
                  : '📌 Please drop into the squad group chat 5-10 minutes prior to session launch.'}
              </Text>
            </View>

            {/* Mission Objective */}
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>🎯 MISSION & OBJECTIVES</Text>
              <Text style={styles.objectiveText}>{squad.missionObjective}</Text>
            </View>

            {/* Tactical Requirements */}
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>🛡️ TACTICAL REQUIREMENTS</Text>
              <View style={styles.reqsRow}>
                <View style={styles.reqCard}>
                  <Text style={styles.reqCardLabel}>MINIMUM RANK</Text>
                  <View style={styles.reqCardValueRow}>
                    <Ionicons name="shield-checkmark" size={14} color="#A855F7" />
                    <Text style={styles.reqCardValue}>{squad.minRank}</Text>
                  </View>
                </View>

                <View style={styles.reqCard}>
                  <Text style={styles.reqCardLabel}>DIFFICULTY TIER</Text>
                  <View style={styles.reqCardValueRow}>
                    <Ionicons name="flame" size={14} color="#F59E0B" />
                    <Text style={styles.reqCardValue}>{squad.difficulty}</Text>
                  </View>
                </View>

                <View style={styles.reqCard}>
                  <Text style={styles.reqCardLabel}>COMMUNICATION</Text>
                  <View style={styles.reqCardValueRow}>
                    <Ionicons
                      name={squad.voiceReq.includes('Discord') ? 'logo-discord' : 'mic'}
                      size={14}
                      color="#00D2FC"
                    />
                    <Text style={styles.reqCardValue}>{squad.voiceReq}</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Squad Host Profile Card */}
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>👑 SQUAD HOST</Text>
              <TouchableOpacity
                style={styles.hostCard}
                activeOpacity={0.8}
                onPress={() => {
                  onClose();
                  router.push(`/user/${squad.host.username || squad.host.id}` as any);
                }}
              >
                <Image source={{ uri: squad.host.avatar }} style={styles.hostAvatar} />
                <View style={styles.hostMeta}>
                  <View style={styles.hostNameRow}>
                    <Text style={styles.hostName}>{squad.host.name}</Text>
                    <View style={styles.hostTag}>
                      <Text style={styles.hostTagText}>HOST</Text>
                    </View>
                  </View>
                  <Text style={styles.hostRankText}>{squad.host.rank}</Text>
                  <Text style={styles.hostUsername}>@{squad.host.username}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#64748B" />
              </TouchableOpacity>
            </View>

            {/* Squad Roster */}
            <View style={styles.sectionBox}>
              <View style={styles.rosterHeaderRow}>
                <Text style={styles.sectionHeader}>
                  👥 SQUAD ROSTER ({squad.currentSpots}/{squad.totalSpots})
                </Text>
                <Text
                  style={[
                    styles.spotsRemainingText,
                    spotsLeft === 0 && { color: '#EF4444' },
                  ]}
                >
                  {spotsLeft > 0 ? `${spotsLeft} spots open` : 'Squad Full'}
                </Text>
              </View>

              {/* Confirmed Members */}
              {squad.members.map((member, idx) => (
                <View key={member.id || idx} style={styles.memberRow}>
                  <Image source={{ uri: member.avatar }} style={styles.memberAvatar} />
                  <View style={styles.memberInfo}>
                    <View style={styles.memberNameRow}>
                      <Text style={styles.memberName}>{member.name}</Text>
                      {member.id === squad.host.id && (
                        <View style={styles.leaderBadge}>
                          <Text style={styles.leaderBadgeText}>LEADER</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.memberRole}>
                      {member.role ? `Role: ${member.role}` : member.rank}
                    </Text>
                  </View>
                  <View style={styles.memberReadyBadge}>
                    <Ionicons name="checkmark-circle" size={14} color="#00F59B" />
                    <Text style={styles.memberReadyText}>Ready</Text>
                  </View>
                </View>
              ))}

              {/* Open Slots Visualizer */}
              {Array.from({ length: spotsLeft }).map((_, i) => (
                <View key={`slot-${i}`} style={styles.openSlotRow}>
                  <View style={styles.openSlotIcon}>
                    <Ionicons name="person-add-outline" size={16} color="#64748B" />
                  </View>
                  <View style={styles.openSlotInfo}>
                    <Text style={styles.openSlotTitle}>Open Squad Slot #{squad.currentSpots + i + 1}</Text>
                    <Text style={styles.openSlotSubtitle}>
                      Requires {squad.minRank} • {squad.voiceReq}
                    </Text>
                  </View>
                  <Text style={styles.openSlotStatus}>Available</Text>
                </View>
              ))}
            </View>

            {/* Lobby Etiquette */}
            <View style={styles.etiquetteBox}>
              <Ionicons name="information-circle-outline" size={16} color="#38BDF8" />
              <Text style={styles.etiquetteText}>
                Joining this squad adds you directly into the host's squad chat group. Comms and game lobby invites will be shared inside.
              </Text>
            </View>
          </ScrollView>

          {/* Sticky Bottom Actions Bar */}
          <View style={styles.bottomBar}>
            {isJoined ? (
              <View style={styles.joinedActionsRow}>
                <TouchableOpacity
                  style={styles.openGroupBtn}
                  activeOpacity={0.85}
                  onPress={() => onOpenGroupChat(squad)}
                >
                  <Ionicons name="chatbubbles" size={18} color="#07080C" style={{ marginRight: 8 }} />
                  <Text style={styles.openGroupBtnText}>Open Squad Group Chat</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.leaveSquadBtn}
                  activeOpacity={0.8}
                  onPress={handleLeaveSquad}
                >
                  <Ionicons name="log-out-outline" size={16} color="#EF4444" />
                  <Text style={styles.leaveSquadBtnText}>Leave</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={[
                  styles.joinMainBtn,
                  isFull && styles.joinMainBtnDisabled,
                  { backgroundColor: isFull ? '#1E293B' : (squad.themeColor || '#00F59B') },
                ]}
                activeOpacity={0.85}
                disabled={isFull}
                onPress={() => onJoinAndRedirect(squad)}
              >
                <Ionicons
                  name={isFull ? 'lock-closed' : 'game-controller'}
                  size={18}
                  color={isFull ? '#64748B' : '#07080C'}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={[
                    styles.joinMainBtnText,
                    isFull && { color: '#64748B' },
                  ]}
                >
                  {isFull
                    ? 'Squad Full (No Slots Open)'
                    : `Join Squad & Enter Group (${spotsLeft} left)`}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#0A0D14',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    height: '92%',
    borderWidth: 1,
    borderColor: '#1E293B',
    overflow: 'hidden',
  },
  coverWrapper: {
    height: 180,
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...(StyleSheet.absoluteFill as object),
    backgroundColor: 'rgba(10, 13, 20, 0.7)',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  bannerBadges: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  gameBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  gameBadgeText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#07080C',
    letterSpacing: 0.5,
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderWidth: 1,
    borderColor: '#334155',
  },
  platformBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#CBD5E1',
    marginLeft: 4,
  },
  bannerTitleBox: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  bannerSquadTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowRadius: 6,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  /* Timing Card */
  timingCard: {
    backgroundColor: '#0F172A',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#334155',
    padding: 14,
    marginBottom: 16,
  },
  timingCardLive: {
    backgroundColor: '#061D1A',
    borderColor: '#00F59B',
  },
  timingCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  timingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timingIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timingSubheader: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 0.8,
  },
  timingTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: '#F8FAFC',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadgeLive: {
    backgroundColor: 'rgba(0, 245, 155, 0.15)',
  },
  statusBadgeScheduled: {
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  timingDetailsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    marginBottom: 10,
  },
  timingDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  timingDetailText: {
    fontSize: 11,
    color: '#CBD5E1',
    fontWeight: '600',
  },
  timingNote: {
    fontSize: 11,
    color: '#94A3B8',
    fontStyle: 'italic',
    lineHeight: 16,
  },
  /* Sections */
  sectionBox: {
    backgroundColor: '#0D111A',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 14,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  objectiveText: {
    fontSize: 14,
    color: '#E2E8F0',
    lineHeight: 20,
    fontWeight: '600',
  },
  reqsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  reqCard: {
    flex: 1,
    backgroundColor: '#131A26',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  reqCardLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 4,
  },
  reqCardValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  reqCardValue: {
    fontSize: 12,
    fontWeight: '800',
    color: '#F8FAFC',
    flexShrink: 1,
  },
  /* Host Card */
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131A26',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  hostAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#00F59B',
    marginRight: 10,
  },
  hostMeta: {
    flex: 1,
  },
  hostNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hostName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  hostTag: {
    backgroundColor: '#00F59B',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  hostTagText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#07080C',
  },
  hostRankText: {
    fontSize: 12,
    color: '#00D2FC',
    fontWeight: '700',
    marginTop: 2,
  },
  hostUsername: {
    fontSize: 11,
    color: '#64748B',
  },
  /* Roster */
  rosterHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  spotsRemainingText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#00F59B',
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131A26',
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  memberAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  memberInfo: {
    flex: 1,
  },
  memberNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  memberName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  leaderBadge: {
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  leaderBadgeText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#FBBF24',
  },
  memberRole: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  memberReadyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 245, 155, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  memberReadyText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00F59B',
  },
  /* Open Slot */
  openSlotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
    borderStyle: 'dashed',
  },
  openSlotIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  openSlotInfo: {
    flex: 1,
  },
  openSlotTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#CBD5E1',
  },
  openSlotSubtitle: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 1,
  },
  openSlotStatus: {
    fontSize: 10,
    fontWeight: '800',
    color: '#38BDF8',
  },
  /* Etiquette */
  etiquetteBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(56, 189, 248, 0.08)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.2)',
  },
  etiquetteText: {
    fontSize: 11,
    color: '#93C5FD',
    lineHeight: 16,
    flex: 1,
  },
  /* Bottom Bar */
  bottomBar: {
    padding: 16,
    paddingBottom: 24,
    backgroundColor: '#0A0D14',
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
  },
  joinMainBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: '#00F59B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  joinMainBtnDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  joinMainBtnText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#07080C',
  },
  joinedActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  openGroupBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00F59B',
    paddingVertical: 14,
    borderRadius: 16,
  },
  openGroupBtnText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#07080C',
  },
  leaveSquadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    gap: 4,
  },
  leaveSquadBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#EF4444',
  },
});
