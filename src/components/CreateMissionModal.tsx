import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  GameItem,
  GAMES_CATALOG,
  GamingDifficulty,
  Platform,
} from '../data/gamingData';
import { useAppStore } from '../store/useAppStore';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSquadCreated?: () => void;
  initialGame?: GameItem | null;
}

const VOICE_OPTIONS: Array<'Discord' | 'In-Game Voice' | 'Mic Required' | 'No Mic / Ping'> = [
  'Discord',
  'In-Game Voice',
  'Mic Required',
  'No Mic / Ping',
];

export const CreateMissionModal: React.FC<Props> = ({
  visible,
  onClose,
  onSquadCreated,
  initialGame,
}) => {
  const addGamingSquad = useAppStore((s) => s.addGamingSquad);

  const [selectedGame, setSelectedGame] = useState<GameItem>(
    initialGame || GAMES_CATALOG[0]
  );
  const [showGamePicker, setShowGamePicker] = useState(false);
  const [gameSearch, setGameSearch] = useState('');

  const [title, setTitle] = useState('');
  const [missionObjective, setMissionObjective] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<GamingDifficulty>(
    selectedGame.difficulties[0] || 'Ranked / Competitive'
  );
  const [selectedRank, setSelectedRank] = useState<string>(
    selectedGame.ranks[Math.min(3, selectedGame.ranks.length - 1)]?.name || 'Any Rank'
  );
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(
    selectedGame.platforms[0] || 'PC'
  );
  const [selectedVoice, setSelectedVoice] = useState<
    'Discord' | 'In-Game Voice' | 'Mic Required' | 'No Mic / Ping'
  >('Discord');
  const [spotsTotal, setSpotsTotal] = useState<number>(selectedGame.maxTeamSize || 4);
  const [scheduledTime, setScheduledTime] = useState('Right Now');

  // Handle game change
  const handleGameSelect = (game: GameItem) => {
    setSelectedGame(game);
    setSelectedDifficulty(game.difficulties[0] || 'Ranked / Competitive');
    setSelectedRank(game.ranks[Math.min(3, game.ranks.length - 1)]?.name || 'Any Rank');
    setSelectedPlatform(game.platforms[0] || 'PC');
    setSpotsTotal(game.maxTeamSize || 4);
    if (game.popularMissions.length > 0) {
      setMissionObjective(game.popularMissions[0]);
    }
    setShowGamePicker(false);
  };

  const handleApplyMissionPreset = (preset: string) => {
    setMissionObjective(preset);
    if (!title) {
      setTitle(`${preset} Squad`);
    }
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a title for your squad or mission.');
      return;
    }
    if (!missionObjective.trim()) {
      Alert.alert('Missing Mission', 'Please specify the mission objective or activity.');
      return;
    }

    addGamingSquad({
      gameId: selectedGame.id,
      gameName: selectedGame.name,
      gameCover: selectedGame.coverImage,
      themeColor: selectedGame.themeColor,
      title: title.trim(),
      missionObjective: missionObjective.trim(),
      difficulty: selectedDifficulty,
      minRank: selectedRank,
      platform: selectedPlatform,
      voiceReq: selectedVoice,
      totalSpots: spotsTotal,
      scheduledTime,
    });

    Alert.alert(
      'Squad Created! 🎮',
      `Your squad "${title}" is now live in the squad finder. Other gaming buddies can join!`
    );

    // Reset and close
    setTitle('');
    setMissionObjective('');
    if (onSquadCreated) onSquadCreated();
    onClose();
  };

  const filteredGames = GAMES_CATALOG.filter(
    (g) =>
      g.name.toLowerCase().includes(gameSearch.toLowerCase()) ||
      g.shortName.toLowerCase().includes(gameSearch.toLowerCase())
  );

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>Post Squad / Mission Lobby</Text>
              <Text style={styles.headerSubtitle}>Find the perfect companions for your game</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Step 1: Selected Game */}
            <Text style={styles.sectionLabel}>CHOOSE GAME (50+ SUPPORTED)</Text>
            <TouchableOpacity
              style={styles.gameSelectorBtn}
              onPress={() => setShowGamePicker(!showGamePicker)}
              activeOpacity={0.8}
            >
              <Image source={{ uri: selectedGame.coverImage }} style={styles.selectedGameCover} />
              <View style={styles.selectedGameInfo}>
                <Text style={styles.selectedGameName}>{selectedGame.name}</Text>
                <Text style={styles.selectedGameGenre}>
                  {selectedGame.genre} • {selectedGame.platforms.join(', ')}
                </Text>
              </View>
              <View style={styles.changeGameBtn}>
                <Text style={styles.changeGameText}>Change</Text>
                <Ionicons name="chevron-down" size={14} color="#00F59B" />
              </View>
            </TouchableOpacity>

            {/* In-Modal Game Picker dropdown */}
            {showGamePicker && (
              <View style={styles.pickerBox}>
                <View style={styles.searchInner}>
                  <Ionicons name="search" size={15} color="#64748B" style={{ marginRight: 6 }} />
                  <TextInput
                    style={styles.searchInnerInput}
                    placeholder="Search 50+ games..."
                    placeholderTextColor="#64748B"
                    value={gameSearch}
                    onChangeText={setGameSearch}
                  />
                </View>
                <ScrollView style={{ maxHeight: 180 }} nestedScrollEnabled>
                  {filteredGames.slice(0, 15).map((g) => (
                    <TouchableOpacity
                      key={g.id}
                      style={[
                        styles.pickerItem,
                        selectedGame.id === g.id && styles.pickerItemSelected,
                      ]}
                      onPress={() => handleGameSelect(g)}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          selectedGame.id === g.id && styles.pickerItemTextSelected,
                        ]}
                      >
                        {g.name} ({g.genre})
                      </Text>
                      {selectedGame.id === g.id && (
                        <Ionicons name="checkmark" size={14} color="#00F59B" />
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}

            {/* Popular Missions Quick-Pills for this game */}
            {selectedGame.popularMissions.length > 0 && (
              <View style={styles.presetsBox}>
                <Text style={styles.presetsLabel}>POPULAR MISSIONS & QUESTS:</Text>
                <View style={styles.presetsRow}>
                  {selectedGame.popularMissions.map((mission, idx) => (
                    <TouchableOpacity
                      key={idx}
                      style={styles.presetPill}
                      onPress={() => handleApplyMissionPreset(mission)}
                    >
                      <Ionicons name="rocket-outline" size={11} color="#38BDF8" />
                      <Text style={styles.presetPillText}>{mission}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Squad Title */}
            <Text style={styles.sectionLabel}>SQUAD TITLE</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Ascendant Push 5-Stack (Need Smokes / IGL)"
              placeholderTextColor="#64748B"
              value={title}
              onChangeText={setTitle}
            />

            {/* Mission Objective */}
            <Text style={styles.sectionLabel}>MISSION / RAID OBJECTIVE</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="e.g. Pushing competitive ranked tonight, high comms, no toxic players. Need 2 solid players."
              placeholderTextColor="#64748B"
              value={missionObjective}
              onChangeText={setMissionObjective}
              multiline
              numberOfLines={3}
            />

            {/* Rank Requirement (Adapts to selected game) */}
            <Text style={styles.sectionLabel}>
              MINIMUM RANK REQUIRED ({selectedGame.ranks.length} TIERS)
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {selectedGame.ranks.map((rank) => {
                const isSelected = selectedRank === rank.name;
                return (
                  <TouchableOpacity
                    key={rank.id}
                    style={[
                      styles.rankOption,
                      isSelected && { borderColor: rank.color, backgroundColor: `${rank.color}25` },
                    ]}
                    onPress={() => setSelectedRank(rank.name)}
                  >
                    <View style={[styles.rankDot, { backgroundColor: rank.color }]} />
                    <Text
                      style={[
                        styles.rankOptionText,
                        isSelected && { color: rank.color, fontWeight: '800' },
                      ]}
                    >
                      {rank.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Difficulty Level */}
            <Text style={styles.sectionLabel}>DIFFICULTY / PLAYSTYLE</Text>
            <View style={styles.optionsWrap}>
              {selectedGame.difficulties.map((diff) => {
                const isSelected = selectedDifficulty === diff;
                return (
                  <TouchableOpacity
                    key={diff}
                    style={[styles.optionPill, isSelected && styles.optionPillActive]}
                    onPress={() => setSelectedDifficulty(diff)}
                  >
                    <Text
                      style={[styles.optionPillText, isSelected && styles.optionPillTextActive]}
                    >
                      {diff}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Platform & Team Size */}
            <View style={styles.twoColumnRow}>
              {/* Platform */}
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.sectionLabel}>PLATFORM</Text>
                <View style={styles.platformRow}>
                  {selectedGame.platforms.map((p) => {
                    const isSelected = selectedPlatform === p;
                    return (
                      <TouchableOpacity
                        key={p}
                        style={[
                          styles.platformSelectBtn,
                          isSelected && styles.platformSelectBtnActive,
                        ]}
                        onPress={() => setSelectedPlatform(p)}
                      >
                        <Text
                          style={[
                            styles.platformSelectText,
                            isSelected && styles.platformSelectTextActive,
                          ]}
                        >
                          {p}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Total Spots Stepper */}
              <View style={{ width: 120 }}>
                <Text style={styles.sectionLabel}>TOTAL SPOTS</Text>
                <View style={styles.stepperContainer}>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setSpotsTotal(Math.max(2, spotsTotal - 1))}
                  >
                    <Ionicons name="remove" size={16} color="#CBD5E1" />
                  </TouchableOpacity>
                  <Text style={styles.stepperNum}>{spotsTotal}</Text>
                  <TouchableOpacity
                    style={styles.stepperBtn}
                    onPress={() => setSpotsTotal(Math.min(10, spotsTotal + 1))}
                  >
                    <Ionicons name="add" size={16} color="#CBD5E1" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Voice Communication */}
            <Text style={styles.sectionLabel}>VOICE COMMUNICATION</Text>
            <View style={styles.optionsWrap}>
              {VOICE_OPTIONS.map((v) => {
                const isSelected = selectedVoice === v;
                return (
                  <TouchableOpacity
                    key={v}
                    style={[styles.optionPill, isSelected && styles.optionPillActive]}
                    onPress={() => setSelectedVoice(v)}
                  >
                    <Ionicons
                      name={v.includes('Discord') ? 'logo-discord' : 'mic-outline'}
                      size={12}
                      color={isSelected ? '#07080C' : '#94A3B8'}
                      style={{ marginRight: 4 }}
                    />
                    <Text
                      style={[styles.optionPillText, isSelected && styles.optionPillTextActive]}
                    >
                      {v}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Session Time */}
            <Text style={styles.sectionLabel}>SESSION TIMING</Text>
            <View style={styles.optionsWrap}>
              {['Right Now', 'Tonight 8:00 PM', 'Tonight 10:00 PM', 'Weekend Session'].map((t) => {
                const isSelected = scheduledTime === t;
                return (
                  <TouchableOpacity
                    key={t}
                    style={[styles.optionPill, isSelected && styles.optionPillActive]}
                    onPress={() => setScheduledTime(t)}
                  >
                    <Ionicons
                      name="time-outline"
                      size={12}
                      color={isSelected ? '#07080C' : '#FBBF24'}
                      style={{ marginRight: 4 }}
                    />
                    <Text
                      style={[styles.optionPillText, isSelected && styles.optionPillTextActive]}
                    >
                      {t}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Submit Button */}
            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.85}>
              <Ionicons name="flash" size={18} color="#07080C" style={{ marginRight: 8 }} />
              <Text style={styles.submitBtnText}>Post Squad & Find Buddies</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#0A0E17',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '92%',
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingTop: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    paddingBottom: 14,
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '800',
  },
  headerSubtitle: {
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionLabel: {
    color: '#64748B',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 14,
  },
  gameSelectorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 10,
  },
  selectedGameCover: {
    width: 44,
    height: 44,
    borderRadius: 8,
    marginRight: 10,
  },
  selectedGameInfo: {
    flex: 1,
  },
  selectedGameName: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
  },
  selectedGameGenre: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },
  changeGameBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 245, 155, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  changeGameText: {
    color: '#00F59B',
    fontSize: 12,
    fontWeight: '700',
  },
  pickerBox: {
    backgroundColor: '#111827',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 8,
    marginTop: 8,
  },
  searchInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 36,
    marginBottom: 8,
  },
  searchInnerInput: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 12,
  },
  pickerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  pickerItemSelected: {
    backgroundColor: 'rgba(0, 245, 155, 0.1)',
  },
  pickerItemText: {
    color: '#CBD5E1',
    fontSize: 12.5,
  },
  pickerItemTextSelected: {
    color: '#00F59B',
    fontWeight: '700',
  },
  presetsBox: {
    backgroundColor: 'rgba(56, 189, 248, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.2)',
    padding: 10,
    marginTop: 10,
  },
  presetsLabel: {
    color: '#38BDF8',
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  presetsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  presetPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  presetPillText: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#111827',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingHorizontal: 14,
    paddingVertical: 11,
    color: '#F8FAFC',
    fontSize: 13,
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  horizontalScroll: {
    flexDirection: 'row',
  },
  rankOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginRight: 8,
  },
  rankDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  rankOptionText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  optionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  optionPillActive: {
    backgroundColor: '#00F59B',
    borderColor: '#00F59B',
  },
  optionPillText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  optionPillTextActive: {
    color: '#07080C',
    fontWeight: '800',
  },
  twoColumnRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  platformRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  platformSelectBtn: {
    backgroundColor: '#111827',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  platformSelectBtnActive: {
    backgroundColor: '#38BDF8',
    borderColor: '#38BDF8',
  },
  platformSelectText: {
    color: '#94A3B8',
    fontSize: 11.5,
    fontWeight: '600',
  },
  platformSelectTextActive: {
    color: '#07080C',
    fontWeight: '800',
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#111827',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 4,
  },
  stepperBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperNum: {
    color: '#00F59B',
    fontSize: 15,
    fontWeight: '800',
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00F59B',
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 24,
  },
  submitBtnText: {
    color: '#07080C',
    fontSize: 15,
    fontWeight: '800',
  },
});
