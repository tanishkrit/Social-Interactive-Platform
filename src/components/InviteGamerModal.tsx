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
import { GamingBuddy, GAMES_CATALOG, GameItem, GamingDifficulty } from '../data/gamingData';
import { useAppStore } from '../store/useAppStore';

interface Props {
  visible: boolean;
  buddy: GamingBuddy | null;
  onClose: () => void;
  onInviteSent?: () => void;
}

export const InviteGamerModal: React.FC<Props> = ({
  visible,
  buddy,
  onClose,
  onInviteSent,
}) => {
  const sendMissionInvite = useAppStore((s) => s.sendMissionInvite);

  // Fallback game if buddy is null
  const defaultGame: GameItem = GAMES_CATALOG[0];

  const [selectedGame, setSelectedGame] = useState<GameItem>(defaultGame);
  const [missionTitle, setMissionTitle] = useState('Duo Ranked Session');
  const [difficulty, setDifficulty] = useState<GamingDifficulty>('Ranked / Competitive');
  const [scheduledTime, setScheduledTime] = useState('Right Now');
  const [voiceReq, setVoiceReq] = useState('Discord');
  const [customNote, setCustomNote] = useState('');

  // Update selected game whenever buddy changes
  React.useEffect(() => {
    if (buddy) {
      const matched =
        GAMES_CATALOG.find(
          (g) =>
            g.name.toLowerCase() === buddy.primaryGame.toLowerCase() ||
            g.shortName.toLowerCase() === buddy.primaryGame.toLowerCase()
        ) || GAMES_CATALOG[0];
      setSelectedGame(matched);
      setMissionTitle(matched.popularMissions[0] || 'Duo Ranked Session');
      setDifficulty(matched.difficulties[0] || 'Ranked / Competitive');
    }
  }, [buddy]);

  const handleSend = () => {
    if (!buddy) return;
    if (!missionTitle.trim()) {
      Alert.alert('Mission Required', 'Please specify a mission title.');
      return;
    }

    sendMissionInvite({
      recipientId: buddy.id,
      recipientName: buddy.name,
      gameId: selectedGame.id,
      gameName: selectedGame.name,
      missionTitle: missionTitle.trim(),
      difficulty,
      rankRequired: buddy.primaryRank,
      scheduledTime,
      voiceReq,
    });

    Alert.alert(
      'Mission Invite Sent! 🚀',
      `Sent mission invite to ${buddy.name} (${buddy.gamerTag}) for ${selectedGame.name}: "${missionTitle}". You will receive a notification when they accept!`
    );

    if (onInviteSent) onInviteSent();
    onClose();
  };

  return (
    <Modal visible={visible && !!buddy} animationType="slide" transparent onRequestClose={onClose}>
      {buddy ? (
        <View style={styles.overlay}>
          <View style={styles.container}>
            {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>Invite Gaming Buddy</Text>
              <Text style={styles.headerSubtitle}>
                Team up for a specific mission or ranked duo
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
            {/* Recipient Profile Card */}
            <View style={styles.recipientCard}>
              <Image source={{ uri: buddy.avatar }} style={styles.recipientAvatar} />
              <View style={styles.recipientInfo}>
                <View style={styles.recipientNameRow}>
                  <Text style={styles.recipientName}>{buddy.name}</Text>
                  <View style={styles.tagBadge}>
                    <Text style={styles.tagBadgeText}>{buddy.gamerTag}</Text>
                  </View>
                </View>
                <Text style={styles.recipientRank}>
                  🎮 {buddy.primaryGame} • <Text style={{ color: '#00F59B' }}>{buddy.primaryRank}</Text>
                </Text>
                <Text style={styles.recipientComms}>
                  {buddy.hasMic ? '🎙️ Mic Ready' : '🔇 No Mic'} • {buddy.playstyle}
                </Text>
              </View>
            </View>

            {/* Select Game */}
            <Text style={styles.sectionLabel}>GAME</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gamesRow}>
              {/* Show buddy's favorite games first, then popular ones */}
              {GAMES_CATALOG.slice(0, 10).map((g) => {
                const isSelected = selectedGame.id === g.id;
                return (
                  <TouchableOpacity
                    key={g.id}
                    style={[styles.gameSelectPill, isSelected && styles.gameSelectPillActive]}
                    onPress={() => {
                      setSelectedGame(g);
                      if (g.popularMissions.length > 0) {
                        setMissionTitle(g.popularMissions[0]);
                      }
                      setDifficulty(g.difficulties[0] || 'Ranked / Competitive');
                    }}
                  >
                    <Image source={{ uri: g.coverImage }} style={styles.gamePillThumb} />
                    <Text
                      style={[styles.gamePillText, isSelected && styles.gamePillTextActive]}
                    >
                      {g.shortName}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Mission Objective / Title */}
            <Text style={styles.sectionLabel}>MISSION / OBJECTIVE</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Competitive Ranked Duo Grind"
              placeholderTextColor="#64748B"
              value={missionTitle}
              onChangeText={setMissionTitle}
            />

            {/* Quick Presets for this game */}
            {selectedGame.popularMissions.length > 0 && (
              <View style={styles.presetsWrap}>
                {selectedGame.popularMissions.map((p, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.presetChip}
                    onPress={() => setMissionTitle(p)}
                  >
                    <Text style={styles.presetChipText}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Difficulty */}
            <Text style={styles.sectionLabel}>DIFFICULTY / MODE</Text>
            <View style={styles.optionsWrap}>
              {selectedGame.difficulties.map((d) => {
                const isSelected = difficulty === d;
                return (
                  <TouchableOpacity
                    key={d}
                    style={[styles.diffPill, isSelected && styles.diffPillActive]}
                    onPress={() => setDifficulty(d)}
                  >
                    <Text style={[styles.diffPillText, isSelected && styles.diffPillTextActive]}>
                      {d}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Timing */}
            <Text style={styles.sectionLabel}>START TIME</Text>
            <View style={styles.optionsWrap}>
              {['Right Now', 'In 30 Mins', 'Tonight 9:00 PM', 'Tomorrow'].map((t) => {
                const isSelected = scheduledTime === t;
                return (
                  <TouchableOpacity
                    key={t}
                    style={[styles.diffPill, isSelected && styles.diffPillActive]}
                    onPress={() => setScheduledTime(t)}
                  >
                    <Text style={[styles.diffPillText, isSelected && styles.diffPillTextActive]}>
                      {t}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Voice Preference */}
            <Text style={styles.sectionLabel}>COMMUNICATION</Text>
            <View style={styles.optionsWrap}>
              {['Discord', 'In-Game Voice', 'No Voice / Pings'].map((v) => {
                const isSelected = voiceReq === v;
                return (
                  <TouchableOpacity
                    key={v}
                    style={[styles.diffPill, isSelected && styles.diffPillActive]}
                    onPress={() => setVoiceReq(v)}
                  >
                    <Text style={[styles.diffPillText, isSelected && styles.diffPillTextActive]}>
                      {v}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Optional Note */}
            <Text style={styles.sectionLabel}>PERSONAL NOTE (OPTIONAL)</Text>
            <TextInput
              style={[styles.input, { height: 60, textAlignVertical: 'top' }]}
              placeholder="e.g. Saw you main Jett, let's hit Ascendant tonight!"
              placeholderTextColor="#64748B"
              value={customNote}
              onChangeText={setCustomNote}
              multiline
            />

            {/* Action Button */}
            <TouchableOpacity style={styles.sendBtn} onPress={handleSend} activeOpacity={0.85}>
              <Ionicons name="paper-plane" size={16} color="#07080C" style={{ marginRight: 8 }} />
              <Text style={styles.sendBtnText}>Send Mission Invite</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    ) : null}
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
    height: '88%',
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingTop: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    paddingBottom: 12,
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
  recipientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D111A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 12,
    marginBottom: 12,
  },
  recipientAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#00F59B',
    marginRight: 12,
  },
  recipientInfo: {
    flex: 1,
  },
  recipientNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  recipientName: {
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
  recipientRank: {
    color: '#CBD5E1',
    fontSize: 12,
    marginTop: 2,
  },
  recipientComms: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  sectionLabel: {
    color: '#64748B',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 12,
  },
  gamesRow: {
    flexDirection: 'row',
  },
  gameSelectPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#111827',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginRight: 8,
  },
  gameSelectPillActive: {
    backgroundColor: 'rgba(0, 245, 155, 0.15)',
    borderColor: '#00F59B',
  },
  gamePillThumb: {
    width: 22,
    height: 22,
    borderRadius: 6,
  },
  gamePillText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  gamePillTextActive: {
    color: '#00F59B',
    fontWeight: '800',
  },
  input: {
    backgroundColor: '#111827',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#F8FAFC',
    fontSize: 13,
  },
  presetsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  presetChip: {
    backgroundColor: 'rgba(56, 189, 248, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.25)',
  },
  presetChipText: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '500',
  },
  optionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  diffPill: {
    backgroundColor: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  diffPillActive: {
    backgroundColor: '#00F59B',
    borderColor: '#00F59B',
  },
  diffPillText: {
    color: '#94A3B8',
    fontSize: 11.5,
    fontWeight: '600',
  },
  diffPillTextActive: {
    color: '#07080C',
    fontWeight: '800',
  },
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00F59B',
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 22,
  },
  sendBtnText: {
    color: '#07080C',
    fontSize: 15,
    fontWeight: '800',
  },
});
