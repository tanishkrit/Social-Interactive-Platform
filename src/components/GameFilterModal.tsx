import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameGenre, GameItem, GAMES_CATALOG } from '../data/gamingData';

interface Props {
  visible: boolean;
  selectedGameId: string | null;
  onSelectGame: (game: GameItem | null) => void;
  onClose: () => void;
}

const GENRES: GameGenre[] = [
  'All',
  'FPS',
  'MOBA',
  'Battle Royale',
  'RPG',
  'Co-op',
  'Fighting',
  'Sports',
  'Survival',
  'Mobile',
];

export const GameFilterModal: React.FC<Props> = ({
  visible,
  selectedGameId,
  onSelectGame,
  onClose,
}) => {
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<GameGenre>('All');

  const filteredGames = useMemo(() => {
    return GAMES_CATALOG.filter((g) => {
      const matchGenre = selectedGenre === 'All' || g.genre === selectedGenre;
      const matchSearch =
        g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.shortName.toLowerCase().includes(search.toLowerCase());
      return matchGenre && matchSearch;
    });
  }, [search, selectedGenre]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Browse 50+ Games</Text>
              <Text style={styles.subtitle}>
                Filter squads and gaming buddies by exact game
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          {/* Search bar */}
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#64748B" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Valorant, Helldivers, EA FC, GTA..."
              placeholderTextColor="#64748B"
              value={search}
              onChangeText={setSearch}
              autoCorrect={false}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={16} color="#64748B" />
              </TouchableOpacity>
            )}
          </View>

          {/* Genre Tabs */}
          <View style={styles.genreWrapper}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.genreContent}
            >
              {GENRES.map((genre) => {
                const isActive = selectedGenre === genre;
                return (
                  <TouchableOpacity
                    key={genre}
                    style={[styles.genrePill, isActive && styles.genrePillActive]}
                    onPress={() => setSelectedGenre(genre)}
                  >
                    <Text style={[styles.genrePillText, isActive && styles.genrePillTextActive]}>
                      {genre}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Results count & Clear button */}
          <View style={styles.statsBar}>
            <Text style={styles.statsText}>
              Showing <Text style={{ color: '#00F59B', fontWeight: '700' }}>{filteredGames.length}</Text> of {GAMES_CATALOG.length} games
            </Text>
            {selectedGameId && (
              <TouchableOpacity
                onPress={() => {
                  onSelectGame(null);
                  onClose();
                }}
              >
                <Text style={styles.clearBtnText}>Show All Games</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Games List */}
          <FlatList
            data={filteredGames}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = selectedGameId === item.id;
              return (
                <TouchableOpacity
                  style={[styles.gameItem, isSelected && styles.gameItemSelected]}
                  activeOpacity={0.8}
                  onPress={() => {
                    onSelectGame(item);
                    onClose();
                  }}
                >
                  <Image source={{ uri: item.coverImage }} style={styles.gameCover} />
                  <View style={styles.gameInfo}>
                    <View style={styles.gameNameRow}>
                      <Text style={styles.gameName}>{item.name}</Text>
                      {isSelected && (
                        <View style={styles.checkBadge}>
                          <Ionicons name="checkmark" size={12} color="#07080C" />
                        </View>
                      )}
                    </View>

                    <View style={styles.gameTagsRow}>
                      <View
                        style={[
                          styles.gameGenreBadge,
                          { backgroundColor: item.themeColor ? `${item.themeColor}25` : '#1E293B' },
                        ]}
                      >
                        <Text
                          style={[
                            styles.gameGenreText,
                            { color: item.themeColor || '#00F59B' },
                          ]}
                        >
                          {item.genre}
                        </Text>
                      </View>

                      <Text style={styles.platformText}>
                        {item.platforms.slice(0, 3).join(', ')}
                      </Text>
                    </View>

                    <Text style={styles.ranksSummary}>
                      🎯 {item.ranks.length} Ranks ({item.ranks[0]?.name} →{' '}
                      {item.ranks[item.ranks.length - 1]?.name})
                    </Text>
                  </View>

                  <View style={styles.lobbiesCountBox}>
                    <Text style={styles.lobbiesNum}>{item.activeLobbiesCount}</Text>
                    <Text style={styles.lobbiesLabel}>squads</Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#0A0E17',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '88%',
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingTop: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    backgroundColor: '#1E293B',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    marginHorizontal: 20,
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 13,
  },
  genreWrapper: {
    marginBottom: 12,
  },
  genreContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  genrePill: {
    backgroundColor: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  genrePillActive: {
    backgroundColor: '#00F59B',
    borderColor: '#00F59B',
  },
  genrePillText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  genrePillTextActive: {
    color: '#07080C',
    fontWeight: '800',
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  statsText: {
    color: '#64748B',
    fontSize: 12,
  },
  clearBtnText: {
    color: '#00F59B',
    fontSize: 12,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  gameItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 10,
    marginBottom: 10,
  },
  gameItemSelected: {
    borderColor: '#00F59B',
    backgroundColor: 'rgba(0, 245, 155, 0.06)',
  },
  gameCover: {
    width: 58,
    height: 58,
    borderRadius: 10,
    marginRight: 12,
  },
  gameInfo: {
    flex: 1,
  },
  gameNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  gameName: {
    color: '#F8FAFC',
    fontSize: 14.5,
    fontWeight: '700',
  },
  checkBadge: {
    backgroundColor: '#00F59B',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameTagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 3,
  },
  gameGenreBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  gameGenreText: {
    fontSize: 10,
    fontWeight: '700',
  },
  platformText: {
    color: '#64748B',
    fontSize: 11,
  },
  ranksSummary: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 4,
  },
  lobbiesCountBox: {
    alignItems: 'center',
    paddingLeft: 8,
  },
  lobbiesNum: {
    color: '#FBBF24',
    fontSize: 15,
    fontWeight: '800',
  },
  lobbiesLabel: {
    color: '#64748B',
    fontSize: 10,
  },
});
