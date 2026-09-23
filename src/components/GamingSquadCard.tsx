import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GamingSquad } from '../data/gamingData';
import { useAppStore } from '../store/useAppStore';

interface Props {
  squad: GamingSquad;
  onPress?: () => void;
  onJoinPress?: (squad: GamingSquad) => void;
  onOpenGroupChat?: (squad: GamingSquad) => void;
}

export const GamingSquadCard: React.FC<Props> = ({
  squad,
  onPress,
  onJoinPress,
  onOpenGroupChat,
}) => {
  const toggleJoin = useAppStore((s) => s.toggleJoinGamingSquad);

  const isFull = squad.currentSpots >= squad.totalSpots;
  const isJoined = !!squad.isUserJoined;
  const spotsLeft = Math.max(0, squad.totalSpots - squad.currentSpots);
  const isLiveNow =
    squad.scheduledTime.toLowerCase().includes('now') ||
    squad.scheduledTime.toLowerCase().includes('right now');

  const handleAction = () => {
    if (isJoined) {
      if (onOpenGroupChat) {
        onOpenGroupChat(squad);
      }
    } else {
      if (onJoinPress) {
        onJoinPress(squad);
      } else {
        toggleJoin(squad.id);
      }
    }
  };

  return (
    <View
      style={[
        styles.card,
        isJoined && { borderColor: squad.themeColor || '#00F59B', borderWidth: 1.5 },
      ]}
    >
      {/* Tappable Card Area to Open Details */}
      <TouchableOpacity activeOpacity={0.88} onPress={onPress}>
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

          {/* Scheduled / Live time badge */}
          {isLiveNow ? (
            <View style={styles.liveTimeBadge}>
              <View style={styles.livePulseDot} />
              <Text style={styles.liveTimeBadgeText}>LIVE NOW</Text>
            </View>
          ) : (
            <View style={styles.timeBadge}>
              <Ionicons name="time-outline" size={12} color="#FBBF24" />
              <Text style={styles.timeBadgeText}>{squad.scheduledTime}</Text>
            </View>
          )}
        </View>

        {/* Card Content */}
        <View style={styles.body}>
          {/* Prominent Session Timing Row */}
          <View
            style={[
              styles.timingBannerRow,
              isLiveNow && styles.timingBannerRowLive,
            ]}
          >
            <Ionicons
              name={isLiveNow ? 'flash' : 'time'}
              size={13}
              color={isLiveNow ? '#00F59B' : '#FBBF24'}
            />
            <Text
              style={[
                styles.timingBannerText,
                isLiveNow && { color: '#00F59B' },
              ]}
            >
              {isLiveNow ? 'Starts: Right Now (Lobby Open)' : `Starts: ${squad.scheduledTime}`}
            </Text>
            <View style={{ flex: 1 }} />
            <View style={styles.detailsHintWrap}>
              <Text style={styles.viewDetailsHint}>Details</Text>
              <Ionicons name="chevron-forward" size={12} color="#38BDF8" />
            </View>
          </View>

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
        </View>
      </TouchableOpacity>

      {/* Join / Open Group Button (Separate from card press to avoid conflicts) */}
      <View style={styles.btnWrapper}>
        <TouchableOpacity
          style={[
            styles.actionBtn,
            isJoined
              ? styles.actionBtnJoined
              : isFull
              ? styles.actionBtnFull
              : styles.actionBtnActive,
          ]}
          onPress={handleAction}
          disabled={!isJoined && isFull}
          activeOpacity={0.8}
        >
          <Ionicons
            name={
              isJoined
                ? 'chatbubbles'
                : isFull
                ? 'lock-closed-outline'
                : 'game-controller'
            }
            size={16}
            color={isJoined ? '#07080C' : '#07080C'}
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
              ? '💬 Open Squad Group Chat'
              : isFull
              ? 'Squad Full'
              : `Join Squad & Enter Group (${spotsLeft} left)`}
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
  liveTimeBadge: {
    position: 'absolute',
    bottom: 8,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00F59B',
  },
  livePulseDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#00F59B',
  },
  liveTimeBadgeText: {
    color: '#00F59B',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  timingBannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.2)',
    marginBottom: 10,
    gap: 6,
  },
  timingBannerRowLive: {
    backgroundColor: 'rgba(0, 245, 155, 0.08)',
    borderColor: 'rgba(0, 245, 155, 0.25)',
  },
  timingBannerText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FBBF24',
  },
  detailsHintWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewDetailsHint: {
    fontSize: 11,
    fontWeight: '700',
    color: '#38BDF8',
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
  btnWrapper: {
    paddingHorizontal: 14,
    paddingBottom: 14,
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
