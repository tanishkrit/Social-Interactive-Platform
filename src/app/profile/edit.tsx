import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Switch,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/useAuthStore';
import { Colors, ActivityModeKey } from '../../theme/colors';
import { VIBE_TAG_OPTIONS, PROMPT_OPTIONS } from '../../data/seedUsers';
import { Spacing, Radii, Shadows } from '../../theme';
import { pickImageFromDevice, capturePhotoFromCamera } from '../../utils/imagePicker';
import { validateAge18Plus, calculateAge } from '../../utils/ageValidator';
import { PhotoItem, GoingOutVibes, ProfilePrompt } from '../../types/user';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
];

const ALL_MODES: ActivityModeKey[] = ['clubbing', 'sports', 'dating', 'gaming', 'travel', 'blind_date'];

const ENERGY_LEVELS: GoingOutVibes['energyLevel'][] = [
  'Chill & Casual',
  'Moderate Momentum',
  'High Energy & Raving',
  'Spontaneous Wildcard',
];

const BILL_SPLIT_OPTIONS: GoingOutVibes['billSplitPreference'][] = [
  'Always split equally',
  'I treat',
  'Pay for what you order',
  'Open to anything',
];

const GENDER_OPTIONS = ['Male', 'Female', 'Non-Binary', 'Prefer not to say'];

export default function EditProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const checkUsernameAvailability = useAuthStore((s) => s.checkUsernameAvailability);

  // Identity & Handle
  const [name, setName] = useState(user?.name || '');
  const [username, setUsername] = useState(user?.username || '');
  const [usernameStatus, setUsernameStatus] = useState<{ available: boolean; message: string } | null>(null);
  const [bio, setBio] = useState(user?.bio || '');
  const [city, setCity] = useState(user?.city || '');
  const [avatar, setAvatar] = useState(user?.avatar || AVATAR_PRESETS[0]);

  // Age, DOB & Gender (Strict 18+ enforcement)
  const [dob, setDob] = useState(user?.dob || '2001-05-14');
  const [gender, setGender] = useState(user?.gender || 'Male');
  const [occupation, setOccupation] = useState(user?.occupation || '');
  const [languages, setLanguages] = useState(user?.languages ? user.languages.join(', ') : 'English');

  // Photo story deck with individual captions (5 to 7 photos)
  const [photosWithCaptions, setPhotosWithCaptions] = useState<PhotoItem[]>(
    user?.photosWithCaptions && user.photosWithCaptions.length > 0
      ? user.photosWithCaptions
      : [
          {
            id: 'p1',
            url: user?.avatar || AVATAR_PRESETS[0],
            caption: 'Getting ready for the weekend acoustic set 🎧',
          },
          {
            id: 'p2',
            url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=80',
            caption: 'Golden hour waterfront padel match 🎾',
          },
          {
            id: 'p3',
            url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80',
            caption: 'Discovering hidden speakeasy spots in Old Town 🍸',
          },
        ]
  );

  // Going Out Vibe DNA
  const [energyLevel, setEnergyLevel] = useState<GoingOutVibes['energyLevel']>(
    user?.goingOutVibes?.energyLevel || 'Moderate Momentum'
  );
  const [weekendStyle, setWeekendStyle] = useState(
    user?.goingOutVibes?.weekendStyle || 'Underground music & sunset sports'
  );
  const [billSplitPreference, setBillSplitPreference] = useState<GoingOutVibes['billSplitPreference']>(
    user?.goingOutVibes?.billSplitPreference || 'Always split equally'
  );
  const [spontaneityScale, setSpontaneityScale] = useState<number>(
    user?.goingOutVibes?.spontaneityScale ?? 75
  );
  const [drinkVibe, setDrinkVibe] = useState(
    user?.goingOutVibes?.drinkVibe || 'Espresso martini or craft soda'
  );
  const [idealFirstHangout, setIdealFirstHangout] = useState(
    user?.goingOutVibes?.idealFirstHangout || 'Coffee then a walk around the arts district'
  );

  // Prompts
  const [prompts, setPrompts] = useState<ProfilePrompt[]>(
    user?.prompts && user.prompts.length > 0
      ? user.prompts
      : [
          {
            id: 'pr1',
            question: PROMPT_OPTIONS[0],
            answer: 'Tell me a crazy idea for a spontaneous weekend roadtrip.',
          },
          {
            id: 'pr2',
            question: PROMPT_OPTIONS[1],
            answer: 'Specialty espresso, bouldering session, then exploring live music.',
          },
        ]
  );

  // Modes & Tags
  const [activeModes, setActiveModes] = useState<ActivityModeKey[]>(user?.activeModes || ['clubbing', 'sports']);
  const [vibeTags, setVibeTags] = useState<string[]>(user?.vibeTags || []);

  // Privacy toggles
  const [showAge, setShowAge] = useState(user?.privacy.showAge ?? true);
  const [incognitoMode, setIncognitoMode] = useState(user?.privacy.incognitoMode ?? false);
  const [allowSquadInvites, setAllowSquadInvites] = useState(user?.privacy.allowSquadInvites ?? true);

  // Age validation result
  const ageValidation = validateAge18Plus(dob);
  const calculatedAge = calculateAge(dob);

  const handleUsernameChange = (val: string) => {
    const clean = val.toLowerCase().replace(/[^a-z0-9_]/g, '');
    setUsername(clean);
    if (clean === user?.username) {
      setUsernameStatus({ available: true, message: 'Current username' });
    } else if (clean.length > 0) {
      setUsernameStatus(checkUsernameAvailability(clean));
    } else {
      setUsernameStatus(null);
    }
  };

  // Device Avatar Upload
  const handlePickAvatarDevice = async () => {
    const uri = await pickImageFromDevice({ aspect: [1, 1], allowsEditing: true });
    if (uri) {
      setAvatar(uri);
    }
  };

  const handleTakeAvatarCamera = async () => {
    const uri = await capturePhotoFromCamera({ aspect: [1, 1], allowsEditing: true });
    if (uri) {
      setAvatar(uri);
    }
  };

  // Add Photo to Story Deck
  const handleAddStoryPhoto = async () => {
    if (photosWithCaptions.length >= 7) {
      Alert.alert('Limit Reached', 'You can upload up to 7 captioned photos in your story deck.');
      return;
    }

    const uri = await pickImageFromDevice({ aspect: [4, 5], allowsEditing: true });
    if (uri) {
      const newItem: PhotoItem = {
        id: `story-${Date.now()}`,
        url: uri,
        caption: 'Favorite social memories 🌟',
      };
      setPhotosWithCaptions([...photosWithCaptions, newItem]);
    }
  };

  const handleUpdateCaption = (id: string, text: string) => {
    setPhotosWithCaptions(
      photosWithCaptions.map((item) => (item.id === id ? { ...item, caption: text } : item))
    );
  };

  const handleRemovePhoto = (id: string) => {
    if (photosWithCaptions.length <= 1) {
      Alert.alert('Keep at least one photo', 'Please maintain at least 1 photo for your profile.');
      return;
    }
    setPhotosWithCaptions(photosWithCaptions.filter((item) => item.id !== id));
  };

  const handleUpdatePromptAnswer = (id: string, text: string) => {
    setPrompts(prompts.map((p) => (p.id === id ? { ...p, answer: text } : p)));
  };

  const toggleMode = (key: ActivityModeKey) => {
    if (activeModes.includes(key)) {
      if (activeModes.length > 1) {
        setActiveModes(activeModes.filter((m) => m !== key));
      }
    } else {
      setActiveModes([...activeModes, key]);
    }
  };

  const toggleVibeTag = (tag: string) => {
    if (vibeTags.includes(tag)) {
      setVibeTags(vibeTags.filter((t) => t !== tag));
    } else {
      if (vibeTags.length < 8) {
        setVibeTags([...vibeTags, tag]);
      }
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Missing Name', 'Please enter your display name.');
      return;
    }

    // STRICT 18+ ENFORCEMENT
    if (!ageValidation.valid) {
      Alert.alert(
        'Age Restriction (18+)',
        ageValidation.message || 'You must be at least 18 years old to use DT.'
      );
      return;
    }

    const cleanU = username.trim().toLowerCase();
    if (cleanU !== user?.username) {
      const check = checkUsernameAvailability(cleanU);
      if (!check.available) {
        Alert.alert('Invalid Username', check.message);
        return;
      }
    }

    const parsedLanguages = languages
      .split(',')
      .map((l) => l.trim())
      .filter(Boolean);

    await updateProfile({
      name: name.trim(),
      username: cleanU,
      bio: bio.trim(),
      city: city.trim(),
      age: calculatedAge >= 18 ? calculatedAge : 24,
      dob: dob.trim(),
      gender,
      occupation: occupation.trim(),
      languages: parsedLanguages,
      avatar,
      photos: photosWithCaptions.map((p) => p.url),
      photosWithCaptions,
      goingOutVibes: {
        energyLevel,
        weekendStyle: weekendStyle.trim(),
        billSplitPreference,
        spontaneityScale,
        drinkVibe: drinkVibe.trim(),
        idealFirstHangout: idealFirstHangout.trim(),
      },
      prompts,
      activeModes,
      vibeTags,
      privacy: {
        showAge,
        showDistance: true,
        incognitoMode,
        allowSquadInvites,
      },
    });

    Alert.alert('Profile Updated', 'Your profile and story deck have been saved successfully!', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <Ionicons name="close" size={22} color="#CBD5E1" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Customize Profile</Text>
        <TouchableOpacity
          onPress={handleSave}
          style={[styles.saveBtn, !ageValidation.valid && styles.saveBtnDisabled]}
          disabled={!ageValidation.valid}
        >
          <Text style={[styles.saveBtnText, !ageValidation.valid && styles.saveBtnTextDisabled]}>
            Save
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* 18+ RESTRICTION WARNING BANNER IF UNDERAGE */}
        {!ageValidation.valid && (
          <View style={styles.ageErrorBanner}>
            <Ionicons name="alert-circle" size={22} color="#EF4444" style={{ marginRight: 8 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.ageErrorTitle}>Strict 18+ Age Restriction</Text>
              <Text style={styles.ageErrorText}>{ageValidation.message}</Text>
            </View>
          </View>
        )}

        {/* PROFILE PICTURE (DEVICE UPLOAD + PRESETS) */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: avatar }} style={styles.mainAvatar} />
            <TouchableOpacity onPress={handlePickAvatarDevice} style={styles.cameraIconBtn}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.avatarHeading}>Profile Picture</Text>
          <Text style={styles.avatarSub}>Upload your high-res headshot from your device</Text>

          <View style={styles.avatarActionButtonsRow}>
            <TouchableOpacity style={styles.uploadBtn} onPress={handlePickAvatarDevice}>
              <Ionicons name="images-outline" size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.uploadBtnText}>Device Photos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cameraBtn} onPress={handleTakeAvatarCamera}>
              <Ionicons name="camera-outline" size={16} color="#CBD5E1" style={{ marginRight: 6 }} />
              <Text style={styles.cameraBtnText}>Take Photo</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.presetsLabel}>Or Pick Curated Avatar</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetsRow}>
            {AVATAR_PRESETS.map((url, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.presetChip, avatar === url && styles.presetChipSelected]}
                onPress={() => setAvatar(url)}
              >
                <Image source={{ uri: url }} style={styles.presetImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* PHOTO STORY DECK WITH CAPTIONS (5-7 PHOTOS) */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionHeader}>Photo Story Deck</Text>
              <Text style={styles.sectionSubtitle}>
                Upload 5–7 photos with captions describing each hangout vibe
              </Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{photosWithCaptions.length} / 7</Text>
            </View>
          </View>

          <View style={styles.storiesContainer}>
            {photosWithCaptions.map((item, idx) => (
              <View key={item.id} style={styles.storyCard}>
                <Image source={{ uri: item.url }} style={styles.storyThumb} />
                <View style={styles.storyContentCol}>
                  <View style={styles.storyTopRow}>
                    <Text style={styles.storyIndexText}>Photo #{idx + 1}</Text>
                    <TouchableOpacity
                      onPress={() => handleRemovePhoto(item.id)}
                      style={styles.deletePhotoBtn}
                    >
                      <Ionicons name="trash-outline" size={16} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                  <TextInput
                    style={styles.captionInput}
                    value={item.caption}
                    onChangeText={(txt) => handleUpdateCaption(item.id, txt)}
                    placeholder="Enter custom caption..."
                    placeholderTextColor="#64748B"
                    multiline
                  />
                </View>
              </View>
            ))}

            {photosWithCaptions.length < 7 && (
              <TouchableOpacity style={styles.addStoryBtn} onPress={handleAddStoryPhoto}>
                <Ionicons name="add-circle" size={22} color="#6366F1" style={{ marginRight: 8 }} />
                <Text style={styles.addStoryBtnText}>
                  + Add Photo to Story Deck from Device ({7 - photosWithCaptions.length} remaining)
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* BASIC IDENTITY & HANDLE */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Identity & Handle</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholderTextColor="#64748B"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.inputLabel}>Unique Username</Text>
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
            <View style={styles.usernameInputRow}>
              <Text style={styles.atText}>@</Text>
              <TextInput
                style={styles.usernameInput}
                value={username}
                onChangeText={handleUsernameChange}
                autoCapitalize="none"
                placeholderTextColor="#64748B"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Bio</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={bio}
              onChangeText={setBio}
              multiline
              numberOfLines={3}
              placeholder="What makes you a great hangout companion?"
              placeholderTextColor="#64748B"
            />
          </View>

          <View style={styles.twoCol}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.inputLabel}>City</Text>
              <TextInput
                style={styles.input}
                value={city}
                onChangeText={setCity}
                placeholder="Downtown Metro"
                placeholderTextColor="#64748B"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Occupation</Text>
              <TextInput
                style={styles.input}
                value={occupation}
                onChangeText={setOccupation}
                placeholder="Architect / DJ"
                placeholderTextColor="#64748B"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Languages Spoken (comma separated)</Text>
            <TextInput
              style={styles.input}
              value={languages}
              onChangeText={setLanguages}
              placeholder="English, Spanish, French"
              placeholderTextColor="#64748B"
            />
          </View>
        </View>

        {/* AGE & STRICT 18+ DATE OF BIRTH */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Age & Date of Birth (Strict 18+)</Text>
          <Text style={styles.sectionSubtitle}>
            DT is an 18+ adult platform. Users under 18 cannot be registered.
          </Text>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.inputLabel}>Date of Birth (YYYY-MM-DD)</Text>
              <Text
                style={[
                  styles.ageStatusTag,
                  { color: ageValidation.valid ? '#10B981' : '#EF4444' },
                ]}
              >
                {ageValidation.valid ? `Age: ${calculatedAge} (Verified 18+)` : 'Must be 18+'}
              </Text>
            </View>
            <TextInput
              style={[styles.input, !ageValidation.valid && styles.inputError]}
              value={dob}
              onChangeText={setDob}
              placeholder="YYYY-MM-DD (e.g. 2001-05-14)"
              placeholderTextColor="#64748B"
            />
          </View>

          {/* Gender selection */}
          <Text style={styles.inputLabel}>Gender</Text>
          <View style={styles.genderRow}>
            {GENDER_OPTIONS.map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.genderChip, gender === g && styles.genderChipSelected]}
                onPress={() => setGender(g)}
              >
                <Text style={[styles.genderText, gender === g && styles.genderTextSelected]}>
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* GOING OUT VIBE DNA (Key Decision Factor) */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Going Out Vibe DNA</Text>
          <Text style={styles.sectionSubtitle}>
            Help people decide if you are compatible to go out together
          </Text>

          {/* Energy Level */}
          <Text style={styles.inputLabel}>Nightlife Energy Level</Text>
          <View style={styles.energyWrap}>
            {ENERGY_LEVELS.map((level) => (
              <TouchableOpacity
                key={level}
                style={[styles.energyChip, energyLevel === level && styles.energyChipSelected]}
                onPress={() => setEnergyLevel(level)}
              >
                <Text
                  style={[styles.energyText, energyLevel === level && styles.energyTextSelected]}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Weekend Style */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Weekend Style</Text>
            <TextInput
              style={styles.input}
              value={weekendStyle}
              onChangeText={setWeekendStyle}
              placeholder="e.g. Underground Techno & Sunset Padel"
              placeholderTextColor="#64748B"
            />
          </View>

          {/* Bill Split Preference */}
          <Text style={styles.inputLabel}>Bill Splitting Preference</Text>
          <View style={styles.energyWrap}>
            {BILL_SPLIT_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[styles.energyChip, billSplitPreference === opt && styles.energyChipSelected]}
                onPress={() => setBillSplitPreference(opt)}
              >
                <Text
                  style={[styles.energyText, billSplitPreference === opt && styles.energyTextSelected]}
                >
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Spontaneity Scale */}
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.inputLabel}>Spontaneity Scale</Text>
              <Text style={styles.percentText}>{spontaneityScale}% Spontaneous</Text>
            </View>
            <View style={styles.spontaneityButtonsRow}>
              {[25, 50, 75, 100].map((val) => (
                <TouchableOpacity
                  key={val}
                  style={[
                    styles.spontaneityBtn,
                    spontaneityScale === val && styles.spontaneityBtnSelected,
                  ]}
                  onPress={() => setSpontaneityScale(val)}
                >
                  <Text
                    style={[
                      styles.spontaneityBtnText,
                      spontaneityScale === val && styles.spontaneityBtnTextSelected,
                    ]}
                  >
                    {val}%
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Drink Vibe & Ideal First Hangout */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Go-To Drink Vibe</Text>
            <TextInput
              style={styles.input}
              value={drinkVibe}
              onChangeText={setDrinkVibe}
              placeholder="e.g. Natural wine, Mezcal, or Matcha"
              placeholderTextColor="#64748B"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Ideal First Hangout</Text>
            <TextInput
              style={styles.input}
              value={idealFirstHangout}
              onChangeText={setIdealFirstHangout}
              placeholder="e.g. Specialty espresso then padel or live jazz"
              placeholderTextColor="#64748B"
            />
          </View>
        </View>

        {/* ICEBREAKER PROMPTS */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Icebreaker Prompts</Text>
          <Text style={styles.sectionSubtitle}>
            Answer prompts so prospective companions know what to talk about
          </Text>

          {prompts.map((p, idx) => (
            <View key={p.id} style={styles.promptEditBox}>
              <Text style={styles.promptQuestionTitle}>PROMPT #{idx + 1}: {p.question}</Text>
              <TextInput
                style={[styles.input, { marginTop: 6 }]}
                value={p.answer}
                onChangeText={(txt) => handleUpdatePromptAnswer(p.id, txt)}
                placeholder="Type your response..."
                placeholderTextColor="#64748B"
                multiline
              />
            </View>
          ))}
        </View>

        {/* ACTIVE MODES SELECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Active Activity Modes</Text>
          <Text style={styles.sectionSubtitle}>
            Select which companion modes you want to appear in
          </Text>
          <View style={styles.modesWrap}>
            {ALL_MODES.map((key) => {
              const mode = Colors.modes[key];
              const isSelected = activeModes.includes(key);
              return (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.modeToggleBtn,
                    isSelected
                      ? { backgroundColor: mode.soft, borderColor: mode.primary }
                      : styles.modeToggleBtnInactive,
                  ]}
                  onPress={() => toggleMode(key)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.modeEmoji}>{mode.emoji}</Text>
                  <Text
                    style={[
                      styles.modeToggleText,
                      isSelected ? { color: mode.primary, fontWeight: '700' } : { color: '#94A3B8' },
                    ]}
                  >
                    {mode.title}
                  </Text>
                  <Ionicons
                    name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
                    size={16}
                    color={isSelected ? mode.primary : '#475569'}
                    style={{ marginLeft: 6 }}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* VIBE TAGS */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Passions & Vibe Tags</Text>
          <Text style={styles.sectionSubtitle}>Tap to add or remove tags (up to 8)</Text>
          <View style={styles.tagsWrap}>
            {VIBE_TAG_OPTIONS.map((tag) => {
              const isSelected = vibeTags.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tagChip, isSelected && styles.tagChipSelected]}
                  onPress={() => toggleVibeTag(tag)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.tagText, isSelected && styles.tagTextSelected]}>
                    {isSelected ? '✓ ' : '+ '}
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* PRIVACY & SAFETY */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Privacy & Safety Settings</Text>

          <View style={styles.switchRow}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>Incognito Mode</Text>
              <Text style={styles.switchDesc}>Hide profile from public browse feed</Text>
            </View>
            <Switch
              value={incognitoMode}
              onValueChange={setIncognitoMode}
              trackColor={{ false: '#1E2338', true: '#6366F1' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>Allow Activity Squad Invites</Text>
              <Text style={styles.switchDesc}>Let hosts invite you to join their hangouts</Text>
            </View>
            <Switch
              value={allowSquadInvites}
              onValueChange={setAllowSquadInvites}
              trackColor={{ false: '#1E2338', true: '#6366F1' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>Show Age on Profile</Text>
              <Text style={styles.switchDesc}>Display age in verified profile card</Text>
            </View>
            <Switch
              value={showAge}
              onValueChange={setShowAge}
              trackColor={{ false: '#1E2338', true: '#6366F1' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 54 : 44,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    backgroundColor: '#07080C',
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: '#1E2338',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  saveBtn: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radii.full,
  },
  saveBtnDisabled: {
    backgroundColor: '#334155',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  saveBtnTextDisabled: {
    color: '#64748B',
  },
  scroll: {
    flex: 1,
  },
  ageErrorBanner: {
    flexDirection: 'row',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: '#EF4444',
    margin: Spacing.lg,
    padding: Spacing.md,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
  ageErrorTitle: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '800',
  },
  ageErrorText: {
    color: '#FCA5A5',
    fontSize: 12,
    marginTop: 2,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  avatarWrapper: {
    position: 'relative',
  },
  mainAvatar: {
    width: 100,
    height: 100,
    borderRadius: Radii.full,
    borderWidth: 3,
    borderColor: '#6366F1',
  },
  cameraIconBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#07080C',
  },
  avatarHeading: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 12,
  },
  avatarSub: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  avatarActionButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: Spacing.md,
  },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radii.full,
  },
  uploadBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  cameraBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2338',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  cameraBtnText: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '700',
  },
  presetsLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    marginTop: Spacing.lg,
    textTransform: 'uppercase',
  },
  presetsRow: {
    marginTop: 10,
    paddingHorizontal: Spacing.lg,
  },
  presetChip: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  presetChipSelected: {
    borderColor: '#6366F1',
  },
  presetImage: {
    width: '100%',
    height: '100%',
  },

  // Photo story deck
  section: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  countBadge: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  countBadgeText: {
    color: '#6366F1',
    fontSize: 12,
    fontWeight: '800',
  },
  storiesContainer: {
    gap: 12,
  },
  storyCard: {
    flexDirection: 'row',
    backgroundColor: '#121422',
    borderRadius: Radii.md,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    gap: 12,
  },
  storyThumb: {
    width: 70,
    height: 90,
    borderRadius: Radii.sm,
    backgroundColor: '#1A1E30',
  },
  storyContentCol: {
    flex: 1,
    justifyContent: 'space-between',
  },
  storyTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storyIndexText: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  deletePhotoBtn: {
    padding: 4,
  },
  captionInput: {
    backgroundColor: '#07080C',
    borderRadius: Radii.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    color: '#FFFFFF',
    fontSize: 12,
    minHeight: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  addStoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    borderWidth: 1,
    borderColor: '#6366F1',
    borderStyle: 'dashed',
    borderRadius: Radii.md,
    paddingVertical: 14,
  },
  addStoryBtnText: {
    color: '#818CF8',
    fontSize: 13,
    fontWeight: '700',
  },

  // Inputs
  inputGroup: {
    marginBottom: Spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  inputLabel: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#121422',
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  twoCol: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  usernameInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121422',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: Spacing.md,
  },
  atText: {
    color: '#6366F1',
    fontSize: 15,
    fontWeight: '800',
    marginRight: 4,
  },
  usernameInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    paddingVertical: 12,
  },
  statusMessage: {
    fontSize: 12,
    fontWeight: '700',
  },
  ageStatusTag: {
    fontSize: 12,
    fontWeight: '800',
  },

  // Gender
  genderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
    marginBottom: Spacing.md,
  },
  genderChip: {
    backgroundColor: '#141724',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  genderChipSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.25)',
    borderColor: '#6366F1',
  },
  genderText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  genderTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // Vibe DNA
  energyWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: Spacing.md,
  },
  energyChip: {
    backgroundColor: '#141724',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  energyChipSelected: {
    backgroundColor: 'rgba(255, 94, 54, 0.2)',
    borderColor: '#FF5E36',
  },
  energyText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  energyTextSelected: {
    color: '#FF5E36',
    fontWeight: '800',
  },
  percentText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '800',
  },
  spontaneityButtonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  spontaneityBtn: {
    flex: 1,
    backgroundColor: '#141724',
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  spontaneityBtnSelected: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: '#10B981',
  },
  spontaneityBtnText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
  },
  spontaneityBtnTextSelected: {
    color: '#10B981',
    fontWeight: '900',
  },

  // Prompts
  promptEditBox: {
    backgroundColor: '#121422',
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
    marginBottom: 12,
  },
  promptQuestionTitle: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // Modes
  modesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  modeToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  modeToggleBtnInactive: {
    backgroundColor: '#141724',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  modeEmoji: {
    fontSize: 13,
    marginRight: 4,
  },
  modeToggleText: {
    fontSize: 12,
  },

  // Tags
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  tagChip: {
    backgroundColor: '#141724',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  tagChipSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.25)',
    borderColor: '#6366F1',
  },
  tagText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  tagTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // Privacy
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  switchTextCol: {
    flex: 1,
    marginRight: Spacing.md,
  },
  switchTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  switchDesc: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
});
