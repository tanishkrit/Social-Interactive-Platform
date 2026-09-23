import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GamingBuddy } from '../data/gamingData';

interface Props {
  buddy: GamingBuddy;
  onInvitePress: (buddy: GamingBuddy) => void;
  onPress?: () => void;
}

export const GamingBuddyCard: React.FC<Props> = ({ buddy, onInvitePress, onPress }) => {
  return (
    <View style={styles.card}>
      {/* Top Header: Avatar + GamerTag + Online Status */}
      <View style={styles.header}>
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: buddy.avatar }} style={styles.avatar} />
          {buddy.isOnline && <View style={styles.onlineBadge} />}
        </View>

        <View style={styles.userInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{buddy.name}</Text>
            <View style={styles.tagBadge}>
              <Text style={styles.tagBadgeText}>{buddy.gamerTag}</Text>
            </View>
          </View>
          <Text style={styles.username}>@{buddy.username}</Text>

          {/* Primary game & rank */}
          <View style={styles.primaryGameRow}>
            <Ionicons name="game-controller" size={13} color="#00F59B" />
            <Text style={styles.primaryGameText}>
              {buddy.primaryGame} • <Text style={styles.primaryRankText}>{buddy.primaryRank}</Text>
            </Text>
          </View>
        </View>

        {/* Invite button */}
        <TouchableOpacity
          style={styles.inviteBtn}
          onPress={() => onInvitePress(buddy)}
          activeOpacity={0.8}
        >
          <Ionicons name="paper-plane" size={13} color="#07080C" />
          <Text style={styles.inviteBtnText}>Invite</Text>
        </TouchableOpacity>
      </View>

      {/* Bio */}
      {buddy.bio ? <Text style={styles.bio}>{buddy.bio}</Text> : null}

      {/* Stats and Playstyle Row */}
      <View style={styles.statsRow}>
        <View style={styles.playstylePill}>
          <Ionicons name="flame" size={12} color="#F59E0B" />
          <Text style={styles.playstyleText}>{buddy.playstyle}</Text>
        </View>

        {buddy.winRate && (
          <View style={styles.statPill}>
            <Text style={styles.statLabel}>WIN RATE: </Text>
            <Text style={styles.statValue}>{buddy.winRate}</Text>
          </View>
        )}

        {buddy.kdRatio && (
          <View style={styles.statPill}>
            <Text style={styles.statLabel}>K/D: </Text>
            <Text style={styles.statValue}>{buddy.kdRatio}</Text>
          </View>
        )}

        <View style={styles.micPill}>
          <Ionicons
            name={buddy.hasMic ? 'mic' : 'mic-off'}
            size={11}
            color={buddy.hasMic ? '#00F59B' : '#64748B'}
          />
          <Text style={[styles.micText, !buddy.hasMic && { color: '#64748B' }]}>
            {buddy.hasMic ? 'Mic Ready' : 'No Mic'}
          </Text>
        </View>
      </View>

      {/* Favorite Games List */}
      <View style={styles.favoriteGamesRow}>
        <Text style={styles.favoriteLabel}>ALSO PLAYS:</Text>
        <View style={styles.chipsContainer}>
          {buddy.favoriteGames.map((g) => (
            <View key={g.gameId} style={styles.gameChip}>
              <Text style={styles.gameChipText}>
                {g.gameName} <Text style={styles.gameChipRank}>({g.rank})</Text>
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0D111A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 14,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#00F59B',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#00F59B',
    borderWidth: 2,
    borderColor: '#0D111A',
  },
  userInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  name: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
  },
  tagBadge: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  tagBadgeText: {
    color: '#38BDF8',
    fontSize: 10,
    fontWeight: '700',
  },
  username: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 1,
  },
  primaryGameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  primaryGameText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  primaryRankText: {
    color: '#00F59B',
    fontWeight: '700',
  },
  inviteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#00F59B',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  inviteBtnText: {
    color: '#07080C',
    fontSize: 12,
    fontWeight: '800',
  },
  bio: {
    color: '#94A3B8',
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  playstylePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.25)',
  },
  playstyleText: {
    color: '#FBBF24',
    fontSize: 11,
    fontWeight: '600',
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '600',
  },
  statValue: {
    color: '#F1F5F9',
    fontSize: 11,
    fontWeight: '700',
  },
  micPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 245, 155, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 245, 155, 0.2)',
  },
  micText: {
    color: '#00F59B',
    fontSize: 10.5,
    fontWeight: '600',
  },
  favoriteGamesRow: {
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    paddingTop: 8,
  },
  favoriteLabel: {
    color: '#64748B',
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 5,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  gameChip: {
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  gameChipText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '500',
  },
  gameChipRank: {
    color: '#38BDF8',
    fontWeight: '600',
  },
});
