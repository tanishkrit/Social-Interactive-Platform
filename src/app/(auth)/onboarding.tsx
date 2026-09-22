import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors, ActivityModeKey } from '../../theme/colors';
import { VIBE_TAG_OPTIONS } from '../../data/seedUsers';
import { Spacing, Radii } from '../../theme';
import { validateAge18Plus, calculateAge } from '../../utils/ageValidator';
import { pickImageFromDevice, capturePhotoFromCamera } from '../../utils/imagePicker';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
];

const MODES_LIST: { key: ActivityModeKey; title: string; emoji: string; color: string; desc: string }[] = [
  { key: 'dating', title: 'Dating Partner', emoji: '❤️', color: '#FF2E63', desc: '1-on-1 dates & authentic romance' },
  { key: 'blind_date', title: 'Blind Date', emoji: '👀', color: '#A855F7', desc: 'Mystery pairings with unveil chemistry' },
  { key: 'travel', title: 'Travel Companion', emoji: '✈️', color: '#00D2FC', desc: 'Weekend road trips & getaways' },
  { key: 'gaming', title: 'Gaming Buddy', emoji: '🎮', color: '#00F59B', desc: 'Co-op, ranked sessions & esports' },
  { key: 'clubbing', title: 'Clubbing Partner', emoji: '🎉', color: '#FF5E36', desc: 'Raves, nightlife, VIP tables' },
  { key: 'sports', title: 'Sports Partner', emoji: '🏆', color: '#FFD600', desc: 'Padel, gym sessions, runs' },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const checkUsernameAvailability = useAuthStore((s) => s.checkUsernameAvailability);
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);

  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Identity & Unique Username & Strict 18+ DOB
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [usernameStatus, setUsernameStatus] = useState<{ available: boolean; message: string } | null>(null);
  const [dob, setDob] = useState('2001-05-14');

  const ageValidation = validateAge18Plus(dob);
  const calculatedAge = calculateAge(dob);

  // Step 2: Location
  const [city, setCity] = useState('Downtown Metro');
  const [radiusKm, setRadiusKm] = useState(25);

  // Step 3: Active Modes
  const [selectedModes, setSelectedModes] = useState<ActivityModeKey[]>(['clubbing', 'sports']);

  // Step 4: Avatar, Bio, Vibe Tags
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_PRESETS[0]);
  const [bio, setBio] = useState('Down for spontaneous activities, weekend sports & electronic music.');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Deep House', 'Padel 3.5+', 'Specialty Coffee']);

  const handlePickAvatarDevice = async () => {
    const uri = await pickImageFromDevice({ aspect: [1, 1], allowsEditing: true });
    if (uri) {
      setSelectedAvatar(uri);
    }
  };

  const handleTakeAvatarCamera = async () => {
    const uri = await capturePhotoFromCamera({ aspect: [1, 1], allowsEditing: true });
    if (uri) {
      setSelectedAvatar(uri);
    }
  };

  const handleUsernameChange = (val: string) => {
    const clean = val.toLowerCase().replace(/[^a-z0-9_]/g, '');
    setUsername(clean);
    if (clean.length > 0) {
      const res = checkUsernameAvailability(clean);
      setUsernameStatus(res);
    } else {
      setUsernameStatus(null);
    }
  };

  const toggleMode = (key: ActivityModeKey) => {
    if (selectedModes.includes(key)) {
      if (selectedModes.length > 1) {
        setSelectedModes(selectedModes.filter((m) => m !== key));
      }
    } else {
      setSelectedModes([...selectedModes, key]);
    }
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      if (selectedTags.length < 6) {
        setSelectedTags([...selectedTags, tag]);
      }
    }
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!name.trim()) return;
      if (!ageValidation.valid) return;
      const cleanU = username.trim() || name.toLowerCase().replace(/[^a-z0-9_]/g, '');
      const check = checkUsernameAvailability(cleanU);
      if (!check.available) {
        setUsernameStatus(check);
        return;
      }
      setUsername(cleanU);
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!city.trim()) return;
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (selectedModes.length === 0) return;
      setCurrentStep(4);
    } else if (currentStep === 4) {
      // Finalize onboarding
      completeOnboarding({
        name: name.trim(),
        username: username.trim(),
        age: calculatedAge > 0 ? calculatedAge : 24,
        dob: dob.trim(),
        city: city.trim(),
        activeModes: selectedModes,
        avatar: selectedAvatar,
        photos: [selectedAvatar],
        bio: bio.trim(),
        vibeTags: selectedTags,
      }).then(() => {
        router.replace('/' as any);
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      {/* Top Progress Header */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => (currentStep > 1 ? setCurrentStep(currentStep - 1) : router.back())}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={20} color="#CBD5E1" />
        </TouchableOpacity>

        {/* Step Indicator */}
        <View style={styles.stepIndicator}>
          {[1, 2, 3, 4].map((step) => (
            <View
              key={step}
              style={[
                styles.stepBar,
                step <= currentStep ? styles.stepBarActive : styles.stepBarInactive,
              ]}
            />
          ))}
        </View>

        <Text style={styles.stepLabel}>Step {currentStep} of 4</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* STEP 1: Name & Unique Username */}
        {currentStep === 1 && (
          <View style={styles.stepSection}>
            <Text style={styles.stepTitle}>Claim your unique handle</Text>
            <Text style={styles.stepDesc}>
              Everyone on DT connects with a verified unique username for hangouts and chats.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>What should we call you? *</Text>
              <TextInput
                style={styles.input}
                placeholder="Full Name (e.g. Alex Miller)"
                placeholderTextColor="#64748B"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.inputLabel}>Unique Username *</Text>
                {usernameStatus && (
                  <Text
                    style={[
                      styles.statusMessage,
                      { color: usernameStatus.available ? '#10B981' : '#EF4444' },
                    ]}
                  >
                    {usernameStatus.message}
                  </Text>
                )}
              </View>

              <View style={styles.usernameInputWrapper}>
                <Text style={styles.atSymbol}>@</Text>
                <TextInput
                  style={styles.usernameInput}
                  placeholder="alex_m"
                  placeholderTextColor="#64748B"
                  autoCapitalize="none"
                  value={username}
                  onChangeText={handleUsernameChange}
                />
                {usernameStatus && (
                  <Ionicons
                    name={usernameStatus.available ? 'checkmark-circle' : 'close-circle'}
                    size={20}
                    color={usernameStatus.available ? '#10B981' : '#EF4444'}
                    style={{ marginRight: 12 }}
                  />
                )}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.inputLabel}>Date of Birth (YYYY-MM-DD) *</Text>
                {dob.length >= 8 && (
                  <View
                    style={[
                      styles.ageBadge,
                      {
                        backgroundColor: ageValidation.valid
                          ? 'rgba(16, 185, 129, 0.15)'
                          : 'rgba(239, 68, 68, 0.15)',
                        borderColor: ageValidation.valid ? '#10B981' : '#EF4444',
                      },
                    ]}
                  >
                    <Ionicons
                      name={ageValidation.valid ? 'shield-checkmark' : 'alert-circle'}
                      size={12}
                      color={ageValidation.valid ? '#10B981' : '#EF4444'}
                      style={{ marginRight: 4 }}
                    />
                    <Text
                      style={[
                        styles.ageBadgeText,
                        { color: ageValidation.valid ? '#10B981' : '#EF4444' },
                      ]}
                    >
                      {calculatedAge > 0 ? `Age: ${calculatedAge}` : 'Invalid DOB'} • {ageValidation.valid ? '18+ Verified' : 'Under 18'}
                    </Text>
                  </View>
                )}
              </View>

              <TextInput
                style={[
                  styles.input,
                  !ageValidation.valid && dob.length >= 8 && { borderColor: '#EF4444' },
                ]}
                placeholder="2001-05-14"
                placeholderTextColor="#64748B"
                value={dob}
                onChangeText={setDob}
                maxLength={10}
              />

              {!ageValidation.valid && dob.length >= 8 && (
                <View style={styles.underageAlertCard}>
                  <Ionicons name="warning" size={18} color="#EF4444" style={{ marginRight: 8 }} />
                  <Text style={styles.underageAlertText}>
                    {ageValidation.message}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* STEP 2: Location */}
        {currentStep === 2 && (
          <View style={styles.stepSection}>
            <Text style={styles.stepTitle}>Where are you based?</Text>
            <Text style={styles.stepDesc}>
              Discover hangouts and spontaneous activities near your neighborhood.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>City or Neighborhood *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Downtown Metro, Brooklyn, Shoreditch"
                placeholderTextColor="#64748B"
                value={city}
                onChangeText={setCity}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Hangout Search Radius: {radiusKm} km</Text>
              <View style={styles.radiusPillsRow}>
                {[10, 25, 50, 100].map((km) => (
                  <TouchableOpacity
                    key={km}
                    style={[
                      styles.radiusPill,
                      radiusKm === km && styles.radiusPillSelected,
                    ]}
                    onPress={() => setRadiusKm(km)}
                  >
                    <Text
                      style={[
                        styles.radiusPillText,
                        radiusKm === km && styles.radiusPillTextSelected,
                      ]}
                    >
                      {km} km
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* STEP 3: Modes */}
        {currentStep === 3 && (
          <View style={styles.stepSection}>
            <Text style={styles.stepTitle}>What are you up for?</Text>
            <Text style={styles.stepDesc}>
              Select the activity modes you want to find people for. You can update these anytime.
            </Text>

            <View style={styles.modesGrid}>
              {MODES_LIST.map((mode) => {
                const isSelected = selectedModes.includes(mode.key);
                return (
                  <TouchableOpacity
                    key={mode.key}
                    style={[
                      styles.modeOptionCard,
                      isSelected && {
                        borderColor: mode.color,
                        backgroundColor: `${mode.color}15`,
                      },
                    ]}
                    onPress={() => toggleMode(mode.key)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.modeOptionTop}>
                      <Text style={styles.modeOptionEmoji}>{mode.emoji}</Text>
                      <View
                        style={[
                          styles.checkbox,
                          isSelected && { backgroundColor: mode.color, borderColor: mode.color },
                        ]}
                      >
                        {isSelected && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                      </View>
                    </View>
                    <Text style={styles.modeOptionTitle}>{mode.title}</Text>
                    <Text style={styles.modeOptionDesc}>{mode.desc}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* STEP 4: Profile Details */}
        {currentStep === 4 && (
          <View style={styles.stepSection}>
            <Text style={styles.stepTitle}>Craft your vibe</Text>
            <Text style={styles.stepDesc}>
              Choose an avatar, describe your interests, and pick your vibe tags.
            </Text>

            {/* Avatar Selection */}
            <Text style={styles.inputLabel}>Profile Picture</Text>
            
            {/* Device Upload Action Buttons */}
            <View style={styles.deviceUploadRow}>
              <TouchableOpacity
                style={styles.uploadBtn}
                onPress={handlePickAvatarDevice}
                activeOpacity={0.8}
              >
                <Ionicons name="images-outline" size={16} color="#6366F1" />
                <Text style={styles.uploadBtnText}>Upload from Photos</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.uploadBtn}
                onPress={handleTakeAvatarCamera}
                activeOpacity={0.8}
              >
                <Ionicons name="camera-outline" size={16} color="#EC4899" />
                <Text style={styles.uploadBtnText}>Take Photo</Text>
              </TouchableOpacity>
            </View>

            {/* Presets Row */}
            <Text style={[styles.inputLabel, { fontSize: 12, color: '#94A3B8', marginBottom: 8 }]}>
              Or choose a curated vibe:
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.avatarRow}>
              {AVATAR_PRESETS.map((url, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.avatarWrapper,
                    selectedAvatar === url && styles.avatarWrapperSelected,
                  ]}
                  onPress={() => setSelectedAvatar(url)}
                >
                  <Image source={{ uri: url }} style={styles.avatarImage} />
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Bio */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Bio & What You Love</Text>
              <TextInput
                style={[styles.input, styles.bioInput]}
                placeholder="Give a taste of your weekend rituals, hobbies..."
                placeholderTextColor="#64748B"
                multiline
                numberOfLines={3}
                value={bio}
                onChangeText={setBio}
              />
            </View>

            {/* Vibe Tags */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Select Your Vibe Tags (Up to 6)</Text>
              <View style={styles.tagsContainer}>
                {VIBE_TAG_OPTIONS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <TouchableOpacity
                      key={tag}
                      style={[styles.vibeTag, isSelected && styles.vibeTagSelected]}
                      onPress={() => toggleTag(tag)}
                    >
                      <Text style={[styles.vibeTagText, isSelected && styles.vibeTagTextSelected]}>
                        {isSelected ? '✓ ' : '+ '}
                        {tag}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        )}

        {/* Next / Complete Button */}
        <TouchableOpacity
          style={[
            styles.continueBtn,
            currentStep === 1 && !ageValidation.valid && styles.continueBtnDisabled,
          ]}
          onPress={handleNext}
          activeOpacity={currentStep === 1 && !ageValidation.valid ? 1 : 0.85}
          disabled={currentStep === 1 && !ageValidation.valid}
        >
          <Text style={styles.continueBtnText}>
            {currentStep === 1 && !ageValidation.valid
              ? '18+ Verification Required'
              : currentStep === 4
              ? 'Enter DT — Ready to Connect 🚀'
              : 'Continue'}
          </Text>
          {(currentStep !== 1 || ageValidation.valid) && (
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
          )}
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 50,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: '#141726',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepBar: {
    width: 28,
    height: 4,
    borderRadius: 2,
  },
  stepBarActive: {
    backgroundColor: '#6366F1',
  },
  stepBarInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  stepLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  stepSection: {
    marginBottom: Spacing.xl,
  },
  stepTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    marginBottom: 8,
  },
  stepDesc: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: Spacing.xl,
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  inputLabel: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  statusMessage: {
    fontSize: 12,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#131625',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 15,
  },
  bioInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  usernameInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131625',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: Radii.md,
  },
  atSymbol: {
    color: '#6366F1',
    fontSize: 16,
    fontWeight: '800',
    paddingLeft: Spacing.lg,
    paddingRight: 4,
  },
  usernameInput: {
    flex: 1,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  radiusPillsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  radiusPill: {
    flex: 1,
    backgroundColor: '#131625',
    paddingVertical: 10,
    borderRadius: Radii.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  radiusPillSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#6366F1',
  },
  radiusPillText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  radiusPillTextSelected: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  modesGrid: {
    gap: 10,
  },
  modeOptionCard: {
    backgroundColor: '#131625',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  modeOptionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  modeOptionEmoji: {
    fontSize: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#64748B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeOptionTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  modeOptionDesc: {
    color: '#94A3B8',
    fontSize: 12,
  },
  avatarRow: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  avatarWrapper: {
    width: 58,
    height: 58,
    borderRadius: Radii.full,
    marginRight: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  avatarWrapperSelected: {
    borderColor: '#6366F1',
    transform: [{ scale: 1.05 }],
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  vibeTag: {
    backgroundColor: '#131625',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  vibeTagSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#6366F1',
  },
  vibeTagText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
  vibeTagTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    borderRadius: Radii.full,
    marginTop: Spacing.lg,
    shadowColor: '#6366F1',
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 4,
  },
  continueBtnDisabled: {
    backgroundColor: '#334155',
    shadowOpacity: 0,
    elevation: 0,
  },
  continueBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  ageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  ageBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  underageAlertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
    borderRadius: Radii.md,
    padding: 12,
    marginTop: 10,
  },
  underageAlertText: {
    color: '#FCA5A5',
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
    fontWeight: '500',
  },
  deviceUploadRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  uploadBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E2338',
    paddingVertical: 10,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  uploadBtnText: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
});
