import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Image,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../store/useAppStore';
import { useChatStore } from '../../store/useChatStore';
import {
  GAMES_CATALOG,
  GameItem,
  GamingBuddy,
  GamingDifficulty,
  GamingSquad,
  Platform,
} from '../../data/gamingData';
import { GamingSquadCard } from '../../components/GamingSquadCard';
import { GamingBuddyCard } from '../../components/GamingBuddyCard';
import { GameFilterModal } from '../../components/GameFilterModal';
import { CreateMissionModal } from '../../components/CreateMissionModal';
import { InviteGamerModal } from '../../components/InviteGamerModal';
import { GameDetailModal } from '../../components/GameDetailModal';
import { SquadDetailModal } from '../../components/SquadDetailModal';

type HubTab = 'squads' | 'buddies' | 'directory';

const DIFFICULTY_FILTERS: Array<'All' | GamingDifficulty> = [
  'All',
  'Ranked / Competitive',
  'Hardcore / Nightfall',
  'Casual / Relaxed',
  'Raid / Endgame',
  'Tournament / Esports',
];

const PLATFORM_FILTERS: Array<'All' | Platform> = [
  'All',
  'PC',
  'PS5',
  'Xbox',
  'Switch',
  'Mobile',
  'Cross-play',
];

export default function GamingHubScreen() {
  const router = useRouter();
  const gamingSquads = useAppStore((s) => s.gamingSquads);
  const gamingBuddies = useAppStore((s) => s.gamingBuddies);

  // Active Tab
  const [activeTab, setActiveTab] = useState<HubTab>('squads');

  // Filters
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | GamingDifficulty>('All');
  const [selectedPlatform, setSelectedPlatform] = useState<'All' | Platform>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [selectedBuddyForInvite, setSelectedBuddyForInvite] = useState<GamingBuddy | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedGameForDetail, setSelectedGameForDetail] = useState<GameItem | null>(null);
  const [selectedSquadForDetail, setSelectedSquadForDetail] = useState<GamingSquad | null>(null);
  const [squadDetailModalVisible, setSquadDetailModalVisible] = useState(false);

  const toggleJoinSquad = useAppStore((s) => s.toggleJoinGamingSquad);
  const joinGamingSquadRoom = useChatStore((s) => s.joinGamingSquadRoom);

  const currentSquadForDetail = useMemo(() => {
    if (!selectedSquadForDetail) return null;
    return gamingSquads.find((s) => s.id === selectedSquadForDetail.id) || selectedSquadForDetail;
  }, [gamingSquads, selectedSquadForDetail]);

  // Filtered Squads
  const filteredSquads = useMemo(() => {
    return gamingSquads.filter((squad) => {
      // Game filter
      if (selectedGame && squad.gameId !== selectedGame.id) return false;
      // Difficulty filter
      if (selectedDifficulty !== 'All' && squad.difficulty !== selectedDifficulty) return false;
      // Platform filter
      if (
        selectedPlatform !== 'All' &&
        squad.platform !== selectedPlatform &&
        squad.platform !== 'Cross-play'
      ) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = squad.title.toLowerCase().includes(query);
        const matchObj = squad.missionObjective.toLowerCase().includes(query);
        const matchGame = squad.gameName.toLowerCase().includes(query);
        const matchRank = squad.minRank.toLowerCase().includes(query);
        if (!matchTitle && !matchObj && !matchGame && !matchRank) return false;
      }
      return true;
    });
  }, [gamingSquads, selectedGame, selectedDifficulty, selectedPlatform, searchQuery]);

  // Filtered Buddies
  const filteredBuddies = useMemo(() => {
    return gamingBuddies.filter((buddy) => {
      // Game filter
      if (selectedGame) {
        const hasGame =
          buddy.primaryGame.toLowerCase().includes(selectedGame.shortName.toLowerCase()) ||
          buddy.primaryGame.toLowerCase().includes(selectedGame.name.toLowerCase()) ||
          buddy.favoriteGames.some((g) => g.gameId === selectedGame.id);
        if (!hasGame) return false;
      }
      // Platform filter
      if (
        selectedPlatform !== 'All' &&
        !buddy.platforms.includes(selectedPlatform as Platform)
      ) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = buddy.name.toLowerCase().includes(query);
        const matchTag = buddy.gamerTag.toLowerCase().includes(query);
        const matchGame = buddy.primaryGame.toLowerCase().includes(query);
        const matchRank = buddy.primaryRank.toLowerCase().includes(query);
        if (!matchName && !matchTag && !matchGame && !matchRank) return false;
      }
      return true;
    });
  }, [gamingBuddies, selectedGame, selectedPlatform, searchQuery]);

  // Filtered 50+ Games Directory
  const filteredDirectory = useMemo(() => {
    return GAMES_CATALOG.filter((g) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          g.name.toLowerCase().includes(query) ||
          g.shortName.toLowerCase().includes(query) ||
          g.genre.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [searchQuery]);

  const handleOpenInvite = (buddy: GamingBuddy) => {
    setSelectedBuddyForInvite(buddy);
    setInviteModalVisible(true);
  };

  const handleOpenGameDetail = (game: GameItem) => {
    setSelectedGameForDetail(game);
    setDetailModalVisible(true);
  };

  const handleOpenSquadDetail = (squad: GamingSquad) => {
    setSelectedSquadForDetail(squad);
    setSquadDetailModalVisible(true);
  };

  const handleJoinAndRedirect = (squad: GamingSquad) => {
    if (!squad.isUserJoined) {
      toggleJoinSquad(squad.id);
    }
    const roomId = joinGamingSquadRoom(squad);
    setSquadDetailModalVisible(false);
    router.push(`/chat/${roomId}` as any);
  };

  const handleOpenGroupChat = (squad: GamingSquad) => {
    const roomId = joinGamingSquadRoom(squad);
    setSquadDetailModalVisible(false);
    router.push(`/chat/${roomId}` as any);
  };

  const hasActiveFilters =
    selectedGame !== null || selectedDifficulty !== 'All' || selectedPlatform !== 'All';

  const resetFilters = () => {
    setSelectedGame(null);
    setSelectedDifficulty('All');
    setSelectedPlatform('All');
    setSearchQuery('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back" size={20} color="#F8FAFC" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <View style={styles.titleRow}>
            <View style={styles.liveDot} />
            <Text style={styles.headerTitle}>Gaming Buddy Hub</Text>
          </View>
          <Text style={styles.headerSubtitle}>54 Games • 150+ Gamers & Squads Online</Text>
        </View>

        <TouchableOpacity
          style={styles.postSquadTopBtn}
          onPress={() => setCreateModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={16} color="#07080C" />
          <Text style={styles.postSquadTopBtnText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={17} color="#64748B" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search games, missions, ranks (e.g. Ascendant, Helldive)..."
          placeholderTextColor="#64748B"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={17} color="#64748B" />
          </TouchableOpacity>
        )}
      </View>

      {/* 50+ Games Quick Horizontal Picker */}
      <View style={styles.gamesCarouselWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.gamesCarouselContent}
        >
          {/* "All Games" Pill */}
          <TouchableOpacity
            style={[styles.gameChip, !selectedGame && styles.gameChipActive]}
            onPress={() => setSelectedGame(null)}
          >
            <Ionicons
              name="infinite"
              size={14}
              color={!selectedGame ? '#07080C' : '#00F59B'}
              style={{ marginRight: 5 }}
            />
            <Text style={[styles.gameChipText, !selectedGame && styles.gameChipTextActive]}>
              All Games
            </Text>
          </TouchableOpacity>

          {/* Trigger Full 50+ Games Browser Modal */}
          <TouchableOpacity
            style={styles.browseAllGamesBtn}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons name="grid-outline" size={13} color="#38BDF8" style={{ marginRight: 4 }} />
            <Text style={styles.browseAllGamesText}>50+ Games Catalog 🔍</Text>
          </TouchableOpacity>

          {/* Top Game Quick Picks */}
          {GAMES_CATALOG.slice(0, 12).map((game) => {
            const isSelected = selectedGame?.id === game.id;
            return (
              <TouchableOpacity
                key={game.id}
                style={[
                  styles.gameChip,
                  isSelected && {
                    backgroundColor: game.themeColor || '#00F59B',
                    borderColor: game.themeColor || '#00F59B',
                  },
                ]}
                onPress={() => setSelectedGame(isSelected ? null : game)}
              >
                <Image source={{ uri: game.coverImage }} style={styles.gameChipThumb} />
                <Text
                  style={[styles.gameChipText, isSelected && { color: '#07080C', fontWeight: '800' }]}
                >
                  {game.shortName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Filter Row: Difficulty & Platform */}
      <View style={styles.filterBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterBarContent}
        >
          {/* Active filter count / Reset button */}
          {hasActiveFilters && (
            <TouchableOpacity style={styles.resetFilterBtn} onPress={resetFilters}>
              <Ionicons name="close-circle" size={13} color="#EF4444" style={{ marginRight: 4 }} />
              <Text style={styles.resetFilterText}>Reset</Text>
            </TouchableOpacity>
          )}

          {/* Difficulty Dropdowns/Pills */}
          {DIFFICULTY_FILTERS.map((diff) => {
            const isSelected = selectedDifficulty === diff;
            return (
              <TouchableOpacity
                key={diff}
                style={[styles.filterPill, isSelected && styles.filterPillActive]}
                onPress={() => setSelectedDifficulty(diff)}
              >
                <Text
                  style={[styles.filterPillText, isSelected && styles.filterPillTextActive]}
                >
                  {diff}
                </Text>
              </TouchableOpacity>
            );
          })}

          {/* Platform Pills */}
          {PLATFORM_FILTERS.map((plat) => {
            const isSelected = selectedPlatform === plat;
            return (
              <TouchableOpacity
                key={plat}
                style={[styles.filterPill, isSelected && styles.filterPillPlatformActive]}
                onPress={() => setSelectedPlatform(plat)}
              >
                <Ionicons
                  name="hardware-chip-outline"
                  size={11}
                  color={isSelected ? '#07080C' : '#64748B'}
                  style={{ marginRight: 4 }}
                />
                <Text
                  style={[
                    styles.filterPillText,
                    isSelected && { color: '#07080C', fontWeight: '800' },
                  ]}
                >
                  {plat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Hub Tabs Header */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'squads' && styles.tabItemActive]}
          onPress={() => setActiveTab('squads')}
        >
          <Ionicons
            name="people"
            size={16}
            color={activeTab === 'squads' ? '#00F59B' : '#64748B'}
            style={{ marginRight: 6 }}
          />
          <Text
            style={[styles.tabItemText, activeTab === 'squads' && styles.tabItemTextActive]}
          >
            Squads ({filteredSquads.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'buddies' && styles.tabItemActive]}
          onPress={() => setActiveTab('buddies')}
        >
          <Ionicons
            name="person"
            size={15}
            color={activeTab === 'buddies' ? '#00F59B' : '#64748B'}
            style={{ marginRight: 6 }}
          />
          <Text
            style={[styles.tabItemText, activeTab === 'buddies' && styles.tabItemTextActive]}
          >
            Gamers ({filteredBuddies.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'directory' && styles.tabItemActive]}
          onPress={() => setActiveTab('directory')}
        >
          <Ionicons
            name="game-controller"
            size={15}
            color={activeTab === 'directory' ? '#00F59B' : '#64748B'}
            style={{ marginRight: 6 }}
          />
          <Text
            style={[styles.tabItemText, activeTab === 'directory' && styles.tabItemTextActive]}
          >
            50+ Games
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Area */}
      {activeTab === 'squads' && (
        <FlatList
          data={filteredSquads}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <GamingSquadCard
              squad={item}
              onPress={() => handleOpenSquadDetail(item)}
              onJoinPress={handleJoinAndRedirect}
              onOpenGroupChat={handleOpenGroupChat}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Ionicons name="game-controller-outline" size={48} color="#334155" />
              <Text style={styles.emptyTitle}>No Squads Found</Text>
              <Text style={styles.emptySubtitle}>
                No live squads match your current filters. Be the first to post a squad for this game!
              </Text>
              <TouchableOpacity
                style={styles.emptyActionBtn}
                onPress={() => setCreateModalVisible(true)}
              >
                <Ionicons name="add" size={16} color="#07080C" style={{ marginRight: 4 }} />
                <Text style={styles.emptyActionBtnText}>Post a Squad Now</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}

      {activeTab === 'buddies' && (
        <FlatList
          data={filteredBuddies}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <GamingBuddyCard buddy={item} onInvitePress={handleOpenInvite} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Ionicons name="person-outline" size={48} color="#334155" />
              <Text style={styles.emptyTitle}>No Gamers Found</Text>
              <Text style={styles.emptySubtitle}>
                Try adjusting your game or platform filter to see more online players.
              </Text>
              <TouchableOpacity style={styles.emptyActionBtn} onPress={resetFilters}>
                <Text style={styles.emptyActionBtnText}>Clear Filters</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}

      {activeTab === 'directory' && (
        <FlatList
          data={filteredDirectory}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.directoryCard}
              activeOpacity={0.85}
              onPress={() => handleOpenGameDetail(item)}
            >
              <Image source={{ uri: item.coverImage }} style={styles.directoryThumb} />
              <View style={styles.directoryInfo}>
                <View style={styles.dirNameRow}>
                  <Text style={styles.dirGameName}>{item.name}</Text>
                  <View
                    style={[
                      styles.dirGenreBadge,
                      { backgroundColor: item.themeColor ? `${item.themeColor}25` : '#1E293B' },
                    ]}
                  >
                    <Text style={[styles.dirGenreText, { color: item.themeColor || '#00F59B' }]}>
                      {item.genre}
                    </Text>
                  </View>
                </View>

                <Text style={styles.dirRanksLine}>
                  🏆 {item.ranks.length} Ranks ({item.ranks[0]?.name} →{' '}
                  {item.ranks[item.ranks.length - 1]?.name})
                </Text>

                <View style={styles.dirMetaRow}>
                  <Text style={styles.dirPlatformText}>{item.platforms.join(' • ')}</Text>
                  <Text style={styles.dirSquadsBadge}>{item.activeLobbiesCount} active squads</Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={18} color="#64748B" />
            </TouchableOpacity>
          )}
        />
      )}

      {/* Floating Action Button (+ Post Squad) */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setCreateModalVisible(true)}
        activeOpacity={0.85}
      >
        <Ionicons name="game-controller" size={20} color="#07080C" style={{ marginRight: 6 }} />
        <Text style={styles.fabText}>Post Squad</Text>
      </TouchableOpacity>

      {/* Mounted Modals */}
      <GameFilterModal
        visible={filterModalVisible}
        selectedGameId={selectedGame?.id || null}
        onSelectGame={(game) => setSelectedGame(game)}
        onClose={() => setFilterModalVisible(false)}
      />

      <CreateMissionModal
        visible={createModalVisible}
        initialGame={selectedGame}
        onClose={() => setCreateModalVisible(false)}
      />

      <InviteGamerModal
        visible={inviteModalVisible}
        buddy={selectedBuddyForInvite}
        onClose={() => {
          setInviteModalVisible(false);
          setSelectedBuddyForInvite(null);
        }}
      />

      <GameDetailModal
        visible={detailModalVisible}
        game={selectedGameForDetail}
        onClose={() => {
          setDetailModalVisible(false);
          setSelectedGameForDetail(null);
        }}
        onFilterByGame={(game) => {
          setSelectedGame(game);
          setActiveTab('squads');
        }}
        onCreateSquadForGame={(game) => {
          setSelectedGame(game);
          setCreateModalVisible(true);
        }}
      />

      <SquadDetailModal
        visible={squadDetailModalVisible}
        squad={currentSquadForDetail}
        onClose={() => {
          setSquadDetailModalVisible(false);
          setSelectedSquadForDetail(null);
        }}
        onJoinAndRedirect={handleJoinAndRedirect}
        onOpenGroupChat={handleOpenGroupChat}
      />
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
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#161F2E',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0D111A',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1E293B',
    marginRight: 12,
  },
  headerCenter: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00F59B',
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 1,
  },
  postSquadTopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#00F59B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  postSquadTopBtnText: {
    color: '#07080C',
    fontSize: 12,
    fontWeight: '800',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    marginHorizontal: 16,
    marginTop: 10,
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  searchInput: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 12.5,
  },
  gamesCarouselWrap: {
    marginTop: 10,
    marginBottom: 6,
  },
  gamesCarouselContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  gameChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  gameChipActive: {
    backgroundColor: '#00F59B',
    borderColor: '#00F59B',
  },
  gameChipThumb: {
    width: 18,
    height: 18,
    borderRadius: 5,
    marginRight: 6,
  },
  gameChipText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  gameChipTextActive: {
    color: '#07080C',
    fontWeight: '800',
  },
  browseAllGamesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  browseAllGamesText: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: '700',
  },
  filterBar: {
    marginBottom: 8,
  },
  filterBarContent: {
    paddingHorizontal: 16,
    gap: 6,
  },
  resetFilterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  resetFilterText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '700',
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  filterPillActive: {
    backgroundColor: '#00F59B',
    borderColor: '#00F59B',
  },
  filterPillPlatformActive: {
    backgroundColor: '#38BDF8',
    borderColor: '#38BDF8',
  },
  filterPillText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
  },
  filterPillTextActive: {
    color: '#07080C',
    fontWeight: '800',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#0D111A',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    padding: 3,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 9,
  },
  tabItemActive: {
    backgroundColor: '#161F2E',
  },
  tabItemText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },
  tabItemTextActive: {
    color: '#00F59B',
    fontWeight: '800',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 90,
  },
  emptyBox: {
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '700',
    marginTop: 12,
  },
  emptySubtitle: {
    color: '#64748B',
    fontSize: 12.5,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 6,
    marginBottom: 16,
  },
  emptyActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00F59B',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  emptyActionBtnText: {
    color: '#07080C',
    fontSize: 13,
    fontWeight: '800',
  },
  directoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 10,
    marginBottom: 10,
  },
  directoryThumb: {
    width: 52,
    height: 52,
    borderRadius: 10,
    marginRight: 12,
  },
  directoryInfo: {
    flex: 1,
  },
  dirNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dirGameName: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '700',
  },
  dirGenreBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  dirGenreText: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  dirRanksLine: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },
  dirMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingRight: 6,
  },
  dirPlatformText: {
    color: '#64748B',
    fontSize: 10.5,
  },
  dirSquadsBadge: {
    color: '#FBBF24',
    fontSize: 10.5,
    fontWeight: '700',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00F59B',
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 24,
    shadowColor: '#00F59B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    color: '#07080C',
    fontSize: 14,
    fontWeight: '800',
  },
});
