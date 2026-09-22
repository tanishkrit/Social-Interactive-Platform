import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, ActivityModeKey } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';
import { Spacing, Radii } from '../theme';
import PremiumEmoji from './PremiumEmoji';

interface CreateActivityModalProps {
  visible: boolean;
  onClose: () => void;
}

const MODE_KEYS: ActivityModeKey[] = ['clubbing', 'sports', 'dating', 'gaming', 'travel', 'blind_date'];

const DEFAULT_COVERS: Record<ActivityModeKey, string> = {
  clubbing: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1000&auto=format&fit=crop&q=80',
  sports: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1000&auto=format&fit=crop&q=80',
  dating: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1000&auto=format&fit=crop&q=80',
  gaming: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000&auto=format&fit=crop&q=80',
  travel: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&auto=format&fit=crop&q=80',
  blind_date: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1000&auto=format&fit=crop&q=80',
};

export const CreateActivityModal: React.FC<CreateActivityModalProps> = ({ visible, onClose }) => {
  const createActivity = useAppStore((s) => s.createActivity);

  const [selectedMode, setSelectedMode] = useState<ActivityModeKey>('clubbing');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [dateTime, setDateTime] = useState('Tonight, 9:30 PM');
  const [costSplit, setCostSplit] = useState<'Free' | 'Split equally' | 'Host covers' | 'Cover your own'>('Split equally');
  const [spotsTotal, setSpotsTotal] = useState(4);
  const [tagsInput, setTagsInput] = useState('Social, Vibes');

  const handlePublish = () => {
    if (!title.trim() || !location.trim()) {
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    createActivity({
      mode: selectedMode,
      title: title.trim(),
      description: description.trim() || 'Join us for this exciting hangout!',
      location: location.trim(),
      venueName: location.trim(),
      distanceKm: 1.2,
      dateTime,
      timeFilter: 'tonight',
      costSplit,
      spotsTotal,
      spotsAvailable: spotsTotal - 1, // Host takes 1
      coverImage: DEFAULT_COVERS[selectedMode],
      tags: tags.length > 0 ? tags : [Colors.modes[selectedMode].title],
    });

    // Reset and close
    setTitle('');
    setDescription('');
    setLocation('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContent}>
          {/* Modal Header */}
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Host a Hangout</Text>
              <Text style={styles.modalSubtitle}>Gather people for activities you love</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={22} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formScroll} showsVerticalScrollIndicator={false}>
            {/* Mode Picker */}
            <Text style={styles.sectionLabel}>Select Activity Mode</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.modesRow}>
              {MODE_KEYS.map((key) => {
                const mode = Colors.modes[key];
                const isSelected = selectedMode === key;
                return (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.modeSelectChip,
                      isSelected && {
                        backgroundColor: mode.soft,
                        borderColor: mode.primary,
                      },
                    ]}
                    onPress={() => setSelectedMode(key)}
                  >
                    <PremiumEmoji name={mode.emoji} size={16} style={{ marginRight: 6 }} />
                    <Text
                      style={[
                        styles.modeTitle,
                        isSelected ? { color: mode.primary, fontWeight: '700' } : { color: '#94A3B8' },
                      ]}
                    >
                      {mode.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Title Input */}
            <Text style={styles.sectionLabel}>Activity Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Rooftop Sunset Beats & Drinks"
              placeholderTextColor="#64748B"
              value={title}
              onChangeText={setTitle}
            />

            {/* Description */}
            <Text style={styles.sectionLabel}>What is the plan?</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Give details on music, vibe, who should join..."
              placeholderTextColor="#64748B"
              multiline
              numberOfLines={3}
              value={description}
              onChangeText={setDescription}
            />

            {/* Location & Time */}
            <View style={styles.twoColRow}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.sectionLabel}>Location / Venue *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Bar Terra"
                  placeholderTextColor="#64748B"
                  value={location}
                  onChangeText={setLocation}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionLabel}>When?</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Tonight, 9:00 PM"
                  placeholderTextColor="#64748B"
                  value={dateTime}
                  onChangeText={setDateTime}
                />
              </View>
            </View>

            {/* Cost Split & Spots */}
            <View style={styles.twoColRow}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.sectionLabel}>Cost Split</Text>
                <View style={styles.pillSelector}>
                  {(['Split equally', 'Cover your own', 'Free'] as const).map((opt) => (
                    <TouchableOpacity
                      key={opt}
                      style={[
                        styles.splitChip,
                        costSplit === opt && styles.splitChipSelected,
                      ]}
                      onPress={() => setCostSplit(opt)}
                    >
                      <Text
                        style={[
                          styles.splitChipText,
                          costSplit === opt && styles.splitChipTextSelected,
                        ]}
                      >
                        {opt}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <View style={{ width: 100 }}>
                <Text style={styles.sectionLabel}>Spots Total</Text>
                <View style={styles.spotsCounterRow}>
                  <TouchableOpacity
                    style={styles.countBtn}
                    onPress={() => setSpotsTotal(Math.max(2, spotsTotal - 1))}
                  >
                    <Text style={styles.countBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.spotsCountValue}>{spotsTotal}</Text>
                  <TouchableOpacity
                    style={styles.countBtn}
                    onPress={() => setSpotsTotal(Math.min(12, spotsTotal + 1))}
                  >
                    <Text style={styles.countBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Tags */}
            <Text style={styles.sectionLabel}>Tags (comma separated)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Deep House, Chill, Sunset"
              placeholderTextColor="#64748B"
              value={tagsInput}
              onChangeText={setTagsInput}
            />

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.publishBtn,
                { backgroundColor: Colors.modes[selectedMode].primary },
              ]}
              onPress={handlePublish}
              activeOpacity={0.85}
            >
              <Text style={styles.publishBtnText}>Publish Hangout 🚀</Text>
            </TouchableOpacity>

            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#111422',
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    maxHeight: '88%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  modalSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: '#1C2033',
    alignItems: 'center',
    justifyContent: 'center',
  },
  formScroll: {},
  sectionLabel: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: Spacing.md,
  },
  modesRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
  },
  modeSelectChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C2033',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.full,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  modeEmoji: {
    fontSize: 14,
    marginRight: 6,
  },
  modeTitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#181C2E',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 14,
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  twoColRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  pillSelector: {
    flexDirection: 'column',
    gap: 4,
  },
  splitChip: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: Radii.sm,
    backgroundColor: '#181C2E',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  splitChipSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#6366F1',
  },
  splitChipText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '500',
  },
  splitChipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  spotsCounterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#181C2E',
    borderRadius: Radii.md,
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  countBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#252B44',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  spotsCountValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  publishBtn: {
    marginTop: Spacing.xl,
    paddingVertical: 14,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  publishBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
