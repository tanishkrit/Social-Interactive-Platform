import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GamingSquad } from '../data/gamingData';
import { useAppStore } from '../store/useAppStore';

interface Props {
  squad: GamingSquad;
  onPress?: () => void;
  onJoinPress?: () => void;
}

export const GamingSquadCard: React.FC<Props> = ({ squad, onPress, onJoinPress }) => {
  const toggleJoin = useAppStore((s) => s.toggleJoinGamingSquad);

  const handleJoinLeave = () => {
    if (onJoinPress) {
      onJoinPress();
    } else {
      toggleJoin(squad.id);
    }
  };

  const isFull = squad.currentSpots >= squad.totalSpots;
  const isJoined = !!squad.isUserJoined;
  const spotsLeft = Math.max(0, squad.totalSpots - squad.currentSpots);

  return (
    <View
      style={[
        styles.card,
        isJoined && { borderColor: squad.themeColor || '#00F59B', borderWidth: 1.5 },
      ]}
    >
      {/* Top Banner Row */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: squad.gameCover }} style={styles.coverImage} />
        <View style={styles.imageOverlay} />

        {/* Top Badges */}
        <View style={styles.topBadgesRow}>
          <View style={[styles.gameBadge, { backgroundColor: squad.themeColor || '#00F59B' }]}>
            <Text style={styles.gameBadgeText}>{squad.gameName.toUpperCase()}</Text>
          </View>
          <View style={styles.platformBadge}>
            <Ionicons name="hardware-chip-outline" size={11} color="#94A3B8" />
            <Text style={styles.platformBadgeText}>{squad.platform}</Text>
          </View>
        </View>

        {/* Scheduled time badge */}
        <View style={styles.timeBadge}>
          <Ionicons name="time-outline" size={12} color="#FBBF24" />
          <Text style={styles.timeBadgeText}>{squad.scheduledTime}</Text>
        </View>
      </View>

      {/* Card Content */}
      <View style={styles.body}>
        {/* Mission Title */}
        <Text style={styles.title} numberOfLines={1}>
          {squad.title}
        </Text>
        <Text style={styles.objective} numberOfLines={2}>
          🎯 {squad.missionObjective}
        </Text>

        {/* Meta badges row (Rank + Difficulty + Voice) */}
        <View style={styles.metaRow}>
          <View style={styles.rankPill}>
            <Ionicons name="shield-half" size={12} color="#A855F7" />
            <Text style={styles.rankPillText}>Min: {squad.minRank}</Text>
          </View>
          <View style={styles.diffPill}>
            <Ionicons name="flash-outline" size={11} color="#F59E0B" />
            <Text style={styles.diffPillText}>{squad.difficulty}</Text>
          </View>
          <View style={styles.voicePill}>
            <Ionicons
              name={squad.voiceReq.includes('Discord') ? 'logo-discord' : 'mic-outline'}
              size={11}
              color="#00D2FC"
            />
            <Text style={styles.voicePillText}>{squad.voiceReq}</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Host & Spots Row */}
        <View style={styles.footerRow}>
          <View style={styles.hostInfo}>
            <Image source={{ uri: squad.host.avatar }} style={styles.hostAvatar} />
            <View>
              <View style={styles.hostNameRow}>
                <Text style={styles.hostName}>{squad.host.name}</Text>
                <Text style={styles.hostBadge}>HOST</Text>
              </View>
              <Text style={styles.hostRank}>{squad.host.rank}</Text>
            </View>
          </View>

          {/* Slots & Avatars Stack */}
          <View style={styles.slotsContainer}>
            <View style={styles.avatarStack}>
              {squad.members.slice(0, 3).map((m, idx) => (
                <Image
                  key={m.id || idx}
                  source={{ uri: m.avatar }}
                  style={[styles.memberAvatar, { marginLeft: idx > 0 ? -10 : 0 }]}
                />
              ))}
              {squad.members.length > 3 && (
                <View style={[styles.memberAvatar, styles.extraMember]}>
                  <Text style={styles.extraMemberText}>+{squad.members.length - 3}</Text>
                </View>
              )}
            </View>
            <Text style={styles.spotsCountText}>
              {squad.currentSpots}/{squad.totalSpots} spots
            </Text>
          </View>
        </View>

        {/* Join Button */}
        <TouchableOpacity
          style={[
            styles.actionBtn,
            isJoined
              ? styles.actionBtnJoined
              : isFull
              ? styles.actionBtnFull
              : styles.actionBtnActive,
          ]}
          onPress={handleJoinLeave}
          disabled={!isJoined && isFull}
          activeOpacity={0.8}
        >
          <Ionicons
            name={
              isJoined
                ? 'checkmark-circle'
                : isFull
                ? 'lock-closed-outline'
                : 'game-controller'
            }
            size={16}
            color={isJoined ? '#00F59B' : '#FFFFFF'}
            style={{ marginRight: 6 }}
          />
          <Text
            style={[
              styles.actionBtnText,
              isJoined && styles.actionBtnJoinedText,
              isFull && !isJoined && styles.actionBtnFullText,
            ]}
          >
            {isJoined
              ? "✓ You're in Squad (Leave)"
              : isFull
              ? 'Squad Full'
              : `Join Squad (${spotsLeft} left)`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0D111A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 16,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 120,
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...(StyleSheet.absoluteFill as object),
    backgroundColor: 'rgba(7, 8, 12, 0.55)',
  },
  topBadgesRow: {
    position: 'absolute',
    top: 10,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gameBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  gameBadgeText: {
    color: '#07080C',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  platformBadgeText: {
    color: '#94A3B8',
    fontSize: 10.5,
    fontWeight: '600',
  },
  timeBadge: {
    position: 'absolute',
    bottom: 8,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
  },
  timeBadgeText: {
    color: '#FDE047',
    fontSize: 10.5,
    fontWeight: '700',
  },
  body: {
    padding: 14,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  objective: {
    color: '#94A3B8',
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  rankPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(168, 85, 247, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  rankPillText: {
    color: '#C084FC',
    fontSize: 11,
    fontWeight: '600',
  },
  diffPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.25)',
  },
  diffPillText: {
    color: '#FBBF24',
    fontSize: 11,
    fontWeight: '600',
  },
  voicePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 210, 252, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 252, 0.25)',
  },
  voicePillText: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#1E293B',
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  hostAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#38BDF8',
  },
  hostNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hostName: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '700',
  },
  hostBadge: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    color: '#38BDF8',
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  hostRank: {
    color: '#64748B',
    fontSize: 11,
  },
  slotsContainer: {
    alignItems: 'flex-end',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  memberAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#0D111A',
  },
  extraMember: {
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -10,
  },
  extraMemberText: {
    color: '#94A3B8',
    fontSize: 9,
    fontWeight: '700',
  },
  spotsCountText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 12,
  },
  actionBtnActive: {
    backgroundColor: '#00F59B',
  },
  actionBtnJoined: {
    backgroundColor: 'rgba(0, 245, 155, 0.12)',
    borderWidth: 1.5,
    borderColor: '#00F59B',
  },
  actionBtnFull: {
    backgroundColor: '#1E293B',
  },
  actionBtnText: {
    color: '#07080C',
    fontSize: 13.5,
    fontWeight: '800',
  },
  actionBtnJoinedText: {
    color: '#00F59B',
  },
  actionBtnFullText: {
    color: '#64748B',
  },
});
