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

const MODE_KEYS: ActivityModeKey[] = [
  'clubbing',
  'sports',
  'dating',
  'gaming',
  'travel',
  'blind_date',
];

const DEFAULT_COVERS: Record<ActivityModeKey, string> = {
  clubbing:
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1000&auto=format&fit=crop&q=80',
  sports:
    'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1000&auto=format&fit=crop&q=80',
  dating:
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1000&auto=format&fit=crop&q=80',
  gaming:
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000&auto=format&fit=crop&q=80',
  travel:
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&auto=format&fit=crop&q=80',
  blind_date:
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1000&auto=format&fit=crop&q=80',
};

export const CreateActivityModal: React.FC<CreateActivityModalProps> = ({
  visible,
  onClose,
}) => {
  const createActivity = useAppStore((s) => s.createActivity);

  const [selectedMode, setSelectedMode] = useState<ActivityModeKey>('sports');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('');
  const [dateTime, setDateTime] = useState('Tomorrow, 6:00 PM');
  const [endTime, setEndTime] = useState('7:30 PM');
  const [duration, setDuration] = useState('1.5 hrs');

  // Pricing
  const [costSplit, setCostSplit] = useState<
    'Free' | 'Split equally' | 'Host covers' | 'Cover your own' | 'Fixed price'
  >('Fixed price');
  const [priceAmount, setPriceAmount] = useState('15');
  const [priceDetails, setPriceDetails] = useState('Court fee & balls included');

  // Spots & Gender Policy
  const [spotsTotal, setSpotsTotal] = useState(6);
  const [genderPolicy, setGenderPolicy] = useState<'balanced' | 'custom' | 'open'>('balanced');
  const [maleSpots, setMaleSpots] = useState(3);
  const [femaleSpots, setFemaleSpots] = useState(3);

  const [tagsInput, setTagsInput] = useState('Padel, Social Match, Intermediate');

  const handleSpotsChange = (newSpots: number) => {
    const valid = Math.max(2, Math.min(20, newSpots));
    setSpotsTotal(valid);
    if (genderPolicy === 'balanced') {
      const half = Math.floor(valid / 2);
      setMaleSpots(half);
      setFemaleSpots(valid - half);
    }
  };

  const handlePolicyChange = (policy: 'balanced' | 'custom' | 'open') => {
    setGenderPolicy(policy);
    if (policy === 'balanced') {
      const half = Math.floor(spotsTotal / 2);
      setMaleSpots(half);
      setFemaleSpots(spotsTotal - half);
    }
  };

  const handlePublish = () => {
    if (!title.trim() || !location.trim()) {
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const hasGenderQuota = genderPolicy !== 'open';

    createActivity({
      mode: selectedMode,
      title: title.trim(),
      description: description.trim() || 'Join us for this exciting hangout!',
      location: location.trim(),
      venueName: location.trim(),
      address: address.trim() || `${location.trim()}, Downtown Metro`,
      distanceKm: 1.5,
      dateTime,
      endTime,
      duration,
      timeFilter: 'this_weekend',
      costSplit,
      pricing: {
        type: costSplit,
        amountPerPerson: costSplit === 'Free' ? 0 : Number(priceAmount) || 0,
        currency: '$',
        details: priceDetails.trim() || undefined,
      },
      spotsTotal,
      spotsAvailable: spotsTotal - 1, // Host takes 1
      genderQuota: hasGenderQuota
        ? {
            enabled: true,
            maleSpots,
            femaleSpots,
          }
        : {
            enabled: false,
            openSpots: spotsTotal,
          },
      coverImage: DEFAULT_COVERS[selectedMode],
      tags: tags.length > 0 ? tags : [Colors.modes[selectedMode].title],
    });

    // Reset and close
    setTitle('');
    setDescription('');
    setLocation('');
    setAddress('');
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
              <Text style={styles.modalSubtitle}>
                Set timing, gender spots, and pricing in detail
              </Text>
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
                        isSelected
                          ? { color: mode.primary, fontWeight: '700' }
                          : { color: '#94A3B8' },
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
              placeholder="e.g. Sunset Padel Match: Intermediate 3.5+"
              placeholderTextColor="#64748B"
              value={title}
              onChangeText={setTitle}
            />

            {/* Description */}
            <Text style={styles.sectionLabel}>What is the plan & expectations?</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Give details on the vibe, requirements, who should join..."
              placeholderTextColor="#64748B"
              multiline
              numberOfLines={3}
              value={description}
              onChangeText={setDescription}
            />

            {/* Venue & Exact Address */}
            <View style={styles.twoColRow}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.sectionLabel}>Venue Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Waterfront Court 3"
                  placeholderTextColor="#64748B"
                  value={location}
                  onChangeText={setLocation}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionLabel}>Exact Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 77 Waterfront Blvd"
                  placeholderTextColor="#64748B"
                  value={address}
                  onChangeText={setAddress}
                />
              </View>
            </View>

            {/* Timing & Duration */}
            <View style={styles.twoColRow}>
              <View style={{ flex: 1.2, marginRight: 8 }}>
                <Text style={styles.sectionLabel}>Start Date & Time</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Tomorrow, 6:00 PM"
                  placeholderTextColor="#64748B"
                  value={dateTime}
                  onChangeText={setDateTime}
                />
              </View>
              <View style={{ flex: 0.8, marginRight: 8 }}>
                <Text style={styles.sectionLabel}>End Time</Text>
                <TextInput
                  style={styles.input}
                  placeholder="7:30 PM"
                  placeholderTextColor="#64748B"
                  value={endTime}
                  onChangeText={setEndTime}
                />
              </View>
              <View style={{ flex: 0.6 }}>
                <Text style={styles.sectionLabel}>Duration</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1.5 hrs"
                  placeholderTextColor="#64748B"
                  value={duration}
                  onChangeText={setDuration}
                />
              </View>
            </View>

            {/* Price & Cost Breakdown */}
            <Text style={styles.sectionLabel}>Pricing & Bill Split Policy</Text>
            <View style={styles.costOptionsRow}>
              {(
                [
                  'Fixed price',
                  'Split equally',
                  'Cover your own',
                  'Free',
                  'Host covers',
                ] as const
              ).map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[
                    styles.costChip,
                    costSplit === opt && styles.costChipSelected,
                  ]}
                  onPress={() => setCostSplit(opt)}
                >
                  <Text
                    style={[
                      styles.costChipText,
                      costSplit === opt && styles.costChipTextSelected,
                    ]}
                  >
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {costSplit === 'Fixed price' || costSplit === 'Split equally' ? (
              <View style={styles.priceDetailRow}>
                <View style={{ width: 110, marginRight: 10 }}>
                  <Text style={styles.subFieldLabel}>Price / Person ($)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="15"
                    placeholderTextColor="#64748B"
                    keyboardType="numeric"
                    value={priceAmount}
                    onChangeText={setPriceAmount}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.subFieldLabel}>What does this cover?</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g. Court booking & drinks"
                    placeholderTextColor="#64748B"
                    value={priceDetails}
                    onChangeText={setPriceDetails}
                  />
                </View>
              </View>
            ) : null}

            {/* Total Spots & Gender Allocation */}
            <View style={styles.genderQuotaBox}>
              <View style={styles.quotaHeaderRow}>
                <View>
                  <Text style={styles.quotaSectionTitle}>Total Spots & Gender Allocation</Text>
                  <Text style={styles.quotaSectionSubtitle}>
                    Choose if you want a balanced or custom gender mix
                  </Text>
                </View>

                {/* Total Spots Stepper */}
                <View style={styles.spotsCounterRow}>
                  <TouchableOpacity
                    style={styles.countBtn}
                    onPress={() => handleSpotsChange(spotsTotal - 1)}
                  >
                    <Text style={styles.countBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.spotsCountValue}>{spotsTotal} Spots</Text>
                  <TouchableOpacity
                    style={styles.countBtn}
                    onPress={() => handleSpotsChange(spotsTotal + 1)}
                  >
                    <Text style={styles.countBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Gender Policy Tabs */}
              <View style={styles.policyTabsRow}>
                <TouchableOpacity
                  style={[
                    styles.policyTab,
                    genderPolicy === 'balanced' && styles.policyTabSelected,
                  ]}
                  onPress={() => handlePolicyChange('balanced')}
                >
                  <Text
                    style={[
                      styles.policyTabText,
                      genderPolicy === 'balanced' && styles.policyTabTextSelected,
                    ]}
                  >
                    ⚖️ Balanced (50/50)
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.policyTab,
                    genderPolicy === 'custom' && styles.policyTabSelected,
                  ]}
                  onPress={() => handlePolicyChange('custom')}
                >
                  <Text
                    style={[
                      styles.policyTabText,
                      genderPolicy === 'custom' && styles.policyTabTextSelected,
                    ]}
                  >
                    ⚙️ Custom Quota
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.policyTab,
                    genderPolicy === 'open' && styles.policyTabSelected,
                  ]}
                  onPress={() => handlePolicyChange('open')}
                >
                  <Text
                    style={[
                      styles.policyTabText,
                      genderPolicy === 'open' && styles.policyTabTextSelected,
                    ]}
                  >
                    🌐 Open to All
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Gender Breakdown Counters */}
              {genderPolicy !== 'open' ? (
                <View style={styles.genderBreakdownContainer}>
                  {/* Boys Spots */}
                  <View style={styles.genderCounterCard}>
                    <Text style={styles.genderCardEmoji}>👦</Text>
                    <Text style={styles.genderCardTitle}>Boys / Men</Text>
                    <View style={styles.stepperMini}>
                      {genderPolicy === 'custom' && (
                        <TouchableOpacity
                          style={styles.miniBtn}
                          onPress={() => {
                            if (maleSpots > 1) {
                              setMaleSpots(maleSpots - 1);
                              setFemaleSpots(spotsTotal - (maleSpots - 1));
                            }
                          }}
                        >
                          <Text style={styles.miniBtnText}>-</Text>
                        </TouchableOpacity>
                      )}
                      <Text style={styles.genderCardCount}>{maleSpots} spots</Text>
                      {genderPolicy === 'custom' && (
                        <TouchableOpacity
                          style={styles.miniBtn}
                          onPress={() => {
                            if (maleSpots < spotsTotal - 1) {
                              setMaleSpots(maleSpots + 1);
                              setFemaleSpots(spotsTotal - (maleSpots + 1));
                            }
                          }}
                        >
                          <Text style={styles.miniBtnText}>+</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>

                  {/* Girls Spots */}
                  <View style={styles.genderCounterCard}>
                    <Text style={styles.genderCardEmoji}>👧</Text>
                    <Text style={styles.genderCardTitle}>Girls / Women</Text>
                    <View style={styles.stepperMini}>
                      {genderPolicy === 'custom' && (
                        <TouchableOpacity
                          style={styles.miniBtn}
                          onPress={() => {
                            if (femaleSpots > 1) {
                              setFemaleSpots(femaleSpots - 1);
                              setMaleSpots(spotsTotal - (femaleSpots - 1));
                            }
                          }}
                        >
                          <Text style={styles.miniBtnText}>-</Text>
                        </TouchableOpacity>
                      )}
                      <Text style={styles.genderCardCount}>{femaleSpots} spots</Text>
                      {genderPolicy === 'custom' && (
                        <TouchableOpacity
                          style={styles.miniBtn}
                          onPress={() => {
                            if (femaleSpots < spotsTotal - 1) {
                              setFemaleSpots(femaleSpots + 1);
                              setMaleSpots(spotsTotal - (femaleSpots + 1));
                            }
                          }}
                        >
                          <Text style={styles.miniBtnText}>+</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </View>
              ) : (
                <View style={styles.openPolicyNotice}>
                  <Ionicons
                    name="people"
                    size={16}
                    color="#64748B"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.openPolicyText}>
                    All {spotsTotal} spots can be joined by anyone regardless of gender.
                  </Text>
                </View>
              )}
            </View>

            {/* Tags */}
            <Text style={styles.sectionLabel}>Tags (comma separated)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Padel, Social Match, Weekend"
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
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#0F121F',
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    maxHeight: '92%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  modalSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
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
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: Spacing.md,
  },
  subFieldLabel: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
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
    fontSize: 13,
  },
  textArea: {
    height: 65,
    textAlignVertical: 'top',
  },
  twoColRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  costOptionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  costChip: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: Radii.full,
    backgroundColor: '#181C2E',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  costChipSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.25)',
    borderColor: '#6366F1',
  },
  costChipText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  costChipTextSelected: {
    color: '#E0E7FF',
    fontWeight: '800',
  },
  priceDetailRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  genderQuotaBox: {
    backgroundColor: 'rgba(99, 102, 241, 0.08)',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    marginTop: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.25)',
  },
  quotaHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  quotaSectionTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  quotaSectionSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
  },
  spotsCounterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#181C2E',
    borderRadius: Radii.md,
    padding: 3,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  countBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#252B44',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  spotsCountValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 8,
  },
  policyTabsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: Spacing.sm,
  },
  policyTab: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: Radii.sm,
    backgroundColor: '#161A2B',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  policyTabSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#6366F1',
  },
  policyTabText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '700',
  },
  policyTabTextSelected: {
    color: '#FFFFFF',
  },
  genderBreakdownContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  genderCounterCard: {
    flex: 1,
    backgroundColor: '#121626',
    borderRadius: Radii.md,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  genderCardEmoji: {
    fontSize: 20,
    marginBottom: 2,
  },
  genderCardTitle: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 6,
  },
  stepperMini: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniBtn: {
    width: 22,
    height: 22,
    borderRadius: 4,
    backgroundColor: '#232942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  genderCardCount: {
    color: '#A5B4FC',
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 8,
  },
  openPolicyNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: Radii.sm,
  },
  openPolicyText: {
    color: '#94A3B8',
    fontSize: 11,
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
    fontWeight: '900',
  },
});
