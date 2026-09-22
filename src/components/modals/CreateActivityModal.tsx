import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityModeKey, MODE_CONFIGS, LuxuryDark, Spacing, Radius } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

const MODES: ActivityModeKey[] = [
  'dating',
  'blind_date',
  'travel',
  'gaming',
  'clubbing',
  'sports',
];

export const CreateActivityModal: React.FC = () => {
  const { isCreateModalOpen, setCreateModalOpen, createActivity } = useAppStore();

  const [selectedMode, setSelectedMode] = useState<ActivityModeKey>('dating');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [venue, setVenue] = useState('');
  const [city, setCity] = useState('');
  const [dateDisplay, setDateDisplay] = useState('Tonight');
  const [timeDisplay, setTimeDisplay] = useState('8:30 PM');
  const [vibeInput, setVibeInput] = useState('Intimate, Fun, Cocktails');
  const [maxSpots, setMaxSpots] = useState(2);
  const [costType, setCostType] = useState<'split_equally' | 'free' | 'host_treats'>('split_equally');

  const modeConfig = MODE_CONFIGS[selectedMode];

  const handleCreate = () => {
    if (!title.trim() || !venue.trim()) {
      return;
    }

    const vibes = vibeInput
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);

    createActivity({
      mode: selectedMode,
      title: title.trim(),
      description: description.trim() || 'Looking forward to meeting awesome people to do this with!',
      venue: venue.trim(),
      city: city.trim() || 'Downtown District',
      dateDisplay: dateDisplay.trim() || 'Tonight',
      timeDisplay: timeDisplay.trim() || '8:00 PM',
      maxSpots,
      vibes: vibes.length > 0 ? vibes : ['Good Energy', 'Spontaneous'],
      costType,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setVenue('');
    setVibeInput('Vibes, Fun');
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isCreateModalOpen}
      onRequestClose={() => setCreateModalOpen(false)}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.handleBar} />

          <View style={styles.header}>
            <Text style={styles.headerTitle}>Host a Hangout</Text>
            <Pressable
              style={styles.closeBtn}
              onPress={() => setCreateModalOpen(false)}>
              <Ionicons name="close" size={20} color="#FFFFFF" />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {/* Step 1: Mode Picker */}
            <Text style={styles.fieldLabel}>Choose Activity Mode</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.modeScroll}>
              {MODES.map((key) => {
                const cfg = MODE_CONFIGS[key];
                const isSelected = selectedMode === key;
                return (
                  <Pressable
                    key={key}
                    onPress={() => setSelectedMode(key)}
                    style={[
                      styles.modeChoice,
                      isSelected && {
                        borderColor: cfg.accent,
                        backgroundColor: cfg.badgeBg,
                      },
                    ]}>
                    <Text style={styles.modeChoiceEmoji}>{cfg.emoji}</Text>
                    <Text
                      style={[
                        styles.modeChoiceText,
                        isSelected && { color: cfg.accent, fontWeight: '700' },
                      ]}>
                      {cfg.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Step 2: Activity Title */}
            <Text style={styles.fieldLabel}>Activity Title</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Candlelit Jazz Lounge, Sunset Bouldering..."
              placeholderTextColor={LuxuryDark.textMuted}
              value={title}
              onChangeText={setTitle}
            />

            {/* Step 3: Venue & City */}
            <View style={styles.twoCol}>
              <View style={{ flex: 1.5 }}>
                <Text style={styles.fieldLabel}>Venue / Spot</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. The Velvet Speakeasy"
                  placeholderTextColor={LuxuryDark.textMuted}
                  value={venue}
                  onChangeText={setVenue}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>City / Area</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Downtown"
                  placeholderTextColor={LuxuryDark.textMuted}
                  value={city}
                  onChangeText={setCity}
                />
              </View>
            </View>

            {/* Step 4: Schedule */}
            <View style={styles.twoCol}>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>When</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Tonight / Friday"
                  placeholderTextColor={LuxuryDark.textMuted}
                  value={dateDisplay}
                  onChangeText={setDateDisplay}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>Time</Text>
                <TextInput
                  style={styles.input}
                  placeholder="8:30 PM"
                  placeholderTextColor={LuxuryDark.textMuted}
                  value={timeDisplay}
                  onChangeText={setTimeDisplay}
                />
              </View>
            </View>

            {/* Step 5: Description */}
            <Text style={styles.fieldLabel}>The Vibe & Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="What makes this exciting? What kind of energy are you looking for?"
              placeholderTextColor={LuxuryDark.textMuted}
              multiline
              numberOfLines={3}
              value={description}
              onChangeText={setDescription}
            />

            {/* Step 6: Vibes comma separated */}
            <Text style={styles.fieldLabel}>Vibe Tags (comma separated)</Text>
            <TextInput
              style={styles.input}
              placeholder="Chill, Electronic, Low-light, Cocktails"
              placeholderTextColor={LuxuryDark.textMuted}
              value={vibeInput}
              onChangeText={setVibeInput}
            />

            {/* Step 7: Spots & Expense */}
            <View style={styles.twoCol}>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>Max Spots</Text>
                <View style={styles.spotsCounter}>
                  <Pressable
                    style={styles.counterBtn}
                    onPress={() => setMaxSpots(Math.max(2, maxSpots - 1))}>
                    <Ionicons name="remove" size={16} color="#FFFFFF" />
                  </Pressable>
                  <Text style={styles.counterText}>{maxSpots} people</Text>
                  <Pressable
                    style={styles.counterBtn}
                    onPress={() => setMaxSpots(Math.min(10, maxSpots + 1))}>
                    <Ionicons name="add" size={16} color="#FFFFFF" />
                  </Pressable>
                </View>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>Expense Plan</Text>
                <View style={styles.expenseRow}>
                  <Pressable
                    style={[
                      styles.expensePill,
                      costType === 'split_equally' && styles.activeExpensePill,
                    ]}
                    onPress={() => setCostType('split_equally')}>
                    <Text style={styles.expensePillText}>Split</Text>
                  </Pressable>
                  <Pressable
                    style={[
                      styles.expensePill,
                      costType === 'free' && styles.activeExpensePill,
                    ]}
                    onPress={() => setCostType('free')}>
                    <Text style={styles.expensePillText}>Free</Text>
                  </Pressable>
                  <Pressable
                    style={[
                      styles.expensePill,
                      costType === 'host_treats' && styles.activeExpensePill,
                    ]}
                    onPress={() => setCostType('host_treats')}>
                    <Text style={styles.expensePillText}>Treat</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            <View style={{ height: 100 }} />
          </ScrollView>

          {/* Floating Post Button */}
          <View style={styles.bottomBar}>
            <Pressable
              style={({ pressed }) => [styles.postPressable, pressed && { opacity: 0.85 }]}
              onPress={handleCreate}>
              <LinearGradient
                colors={modeConfig.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.postGradient}>
                <Ionicons name="sparkles" size={18} color="#FFFFFF" />
                <Text style={styles.postButtonText}>Launch Hangout</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: LuxuryDark.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '92%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignSelf: 'center',
    marginTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  headerTitle: {
    color: LuxuryDark.text,
    fontSize: 18,
    fontWeight: '800',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: LuxuryDark.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  fieldLabel: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 7,
    marginTop: 10,
  },
  modeScroll: {
    gap: 8,
    paddingBottom: 6,
  },
  modeChoice: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: Radius.sm,
    backgroundColor: LuxuryDark.card,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    gap: 6,
  },
  modeChoiceEmoji: {
    fontSize: 14,
  },
  modeChoiceText: {
    color: LuxuryDark.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  input: {
    backgroundColor: LuxuryDark.card,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    color: LuxuryDark.text,
    fontSize: 14,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  twoCol: {
    flexDirection: 'row',
    gap: 12,
  },
  spotsCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: LuxuryDark.card,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    borderRadius: Radius.sm,
    padding: 6,
  },
  counterBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: LuxuryDark.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterText: {
    color: LuxuryDark.text,
    fontSize: 13,
    fontWeight: '700',
  },
  expenseRow: {
    flexDirection: 'row',
    gap: 6,
    height: 46,
    alignItems: 'center',
  },
  expensePill: {
    flex: 1,
    height: 44,
    borderRadius: Radius.sm,
    backgroundColor: LuxuryDark.card,
    borderWidth: 1,
    borderColor: LuxuryDark.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeExpensePill: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#818CF8',
  },
  expensePillText: {
    color: LuxuryDark.text,
    fontSize: 12,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    backgroundColor: 'rgba(7, 8, 12, 0.96)',
    borderTopWidth: 1,
    borderColor: LuxuryDark.cardBorder,
  },
  postPressable: {
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  postGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  postButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
