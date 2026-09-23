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
import { GameItem } from '../data/gamingData';

interface Props {
  visible: boolean;
  game: GameItem | null;
  onClose: () => void;
  onFilterByGame: (game: GameItem) => void;
  onCreateSquadForGame: (game: GameItem) => void;
}

export const GameDetailModal: React.FC<Props> = ({
  visible,
  game,
  onClose,
  onFilterByGame,
  onCreateSquadForGame,
}) => {
  if (!game) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Cover Header */}
          <View style={styles.coverWrapper}>
            <Image source={{ uri: game.coverImage }} style={styles.coverImage} />
            <View style={styles.imageOverlay} />

            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.titleOverlay}>
              <View style={[styles.genreBadge, { backgroundColor: game.themeColor || '#00F59B' }]}>
                <Text style={styles.genreBadgeText}>{game.genre}</Text>
              </View>
              <Text style={styles.gameTitle}>{game.name}</Text>
              <Text style={styles.platformsLine}>
                {game.platforms.join(' • ')} • Max Team: {game.maxTeamSize} Players
              </Text>
            </View>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
            {/* Description */}
            <Text style={styles.desc}>{game.description}</Text>

            {/* Quick Stats Grid */}
            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={styles.statNum}>{game.activeLobbiesCount}</Text>
                <Text style={styles.statLabel}>Active Squads</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNum}>{game.activeGamersCount}</Text>
                <Text style={styles.statLabel}>Online Buddies</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNum}>{game.ranks.length}</Text>
                <Text style={styles.statLabel}>Rank Tiers</Text>
              </View>
            </View>

            {/* Complete Rank Ladder */}
            <Text style={styles.sectionTitle}>COMPETITIVE RANK LADDER ({game.ranks.length} TIERS)</Text>
            <View style={styles.ranksLadder}>
              {game.ranks.map((r, idx) => (
                <View key={r.id || idx} style={styles.rankTierRow}>
                  <View style={[styles.rankTierNumber, { borderColor: r.color }]}>
                    <Text style={[styles.rankTierNumberText, { color: r.color }]}>{idx + 1}</Text>
                  </View>
                  <View style={[styles.rankTierDot, { backgroundColor: r.color }]} />
                  <Text style={[styles.rankTierName, { color: r.color }]}>{r.name}</Text>
                  <Text style={styles.rankTierSub}>
                    {idx === game.ranks.length - 1
                      ? 'Pinnacle Tier'
                      : idx === 0
                      ? 'Starting Tier'
                      : 'Competitive'}
                  </Text>
                </View>
              ))}
            </View>

            {/* Difficulties */}
            <Text style={styles.sectionTitle}>PLAYSTYLES & DIFFICULTIES</Text>
            <View style={styles.chipsWrap}>
              {game.difficulties.map((d) => (
                <View key={d} style={styles.diffChip}>
                  <Ionicons name="flash-outline" size={12} color="#FBBF24" />
                  <Text style={styles.diffChipText}>{d}</Text>
                </View>
              ))}
            </View>

            {/* Popular Missions */}
            <Text style={styles.sectionTitle}>POPULAR MISSIONS & RAIDS</Text>
            <View style={styles.missionsList}>
              {game.popularMissions.map((m, idx) => (
                <View key={idx} style={styles.missionItem}>
                  <Ionicons name="rocket-outline" size={14} color="#00F59B" style={{ marginRight: 8 }} />
                  <Text style={styles.missionText}>{m}</Text>
                </View>
              ))}
            </View>

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.filterBtn}
                onPress={() => {
                  onFilterByGame(game);
                  onClose();
                }}
              >
                <Ionicons name="search" size={16} color="#00F59B" style={{ marginRight: 6 }} />
                <Text style={styles.filterBtnText}>Filter Squads</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.createBtn}
                onPress={() => {
                  onCreateSquadForGame(game);
                  onClose();
                }}
              >
                <Ionicons name="add" size={18} color="#07080C" style={{ marginRight: 4 }} />
                <Text style={styles.createBtnText}>Post Squad</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
    backgroundColor: '#0A0E17',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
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
    backgroundColor: 'rgba(10, 14, 23, 0.7)',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleOverlay: {
    position: 'absolute',
    bottom: 14,
    left: 20,
    right: 20,
  },
  genreBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  genreBadgeText: {
    color: '#07080C',
    fontSize: 10,
    fontWeight: '800',
  },
  gameTitle: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '800',
  },
  platformsLine: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  desc: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#0D111A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 12,
    alignItems: 'center',
  },
  statNum: {
    color: '#00F59B',
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 10.5,
    marginTop: 2,
  },
  sectionTitle: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginTop: 10,
  },
  ranksLadder: {
    backgroundColor: '#0D111A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 10,
    marginBottom: 16,
  },
  rankTierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#161F2E',
  },
  rankTierNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  rankTierNumberText: {
    fontSize: 10,
    fontWeight: '700',
  },
  rankTierDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  rankTierName: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  rankTierSub: {
    color: '#64748B',
    fontSize: 11,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  diffChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  diffChipText: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '600',
  },
  missionsList: {
    backgroundColor: '#0D111A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 12,
    marginBottom: 20,
    gap: 8,
  },
  missionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  missionText: {
    color: '#CBD5E1',
    fontSize: 12.5,
    flex: 1,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  filterBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 245, 155, 0.1)',
    borderWidth: 1.5,
    borderColor: '#00F59B',
    paddingVertical: 13,
    borderRadius: 12,
  },
  filterBtnText: {
    color: '#00F59B',
    fontSize: 14,
    fontWeight: '700',
  },
  createBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00F59B',
    paddingVertical: 13,
    borderRadius: 12,
  },
  createBtnText: {
    color: '#07080C',
    fontSize: 14,
    fontWeight: '800',
  },
});
