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
import { VIBE_TAG_OPTIONS } from '../../data/seedUsers';
import { Spacing, Radii } from '../../theme';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
];

const ALL_MODES: ActivityModeKey[] = ['clubbing', 'sports', 'dating', 'gaming', 'travel', 'blind_date'];

export default function EditProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const checkUsernameAvailability = useAuthStore((s) => s.checkUsernameAvailability);

  const [name, setName] = useState(user?.name || '');
  const [username, setUsername] = useState(user?.username || '');
  const [usernameStatus, setUsernameStatus] = useState<{ available: boolean; message: string } | null>(null);
  const [bio, setBio] = useState(user?.bio || '');
  const [city, setCity] = useState(user?.city || '');
  const [age, setAge] = useState(user?.age ? String(user.age) : '24');
  const [avatar, setAvatar] = useState(user?.avatar || AVATAR_PRESETS[0]);
  const [activeModes, setActiveModes] = useState<ActivityModeKey[]>(user?.activeModes || ['clubbing', 'sports']);
  const [vibeTags, setVibeTags] = useState<string[]>(user?.vibeTags || []);

  // Privacy toggles
  const [showAge, setShowAge] = useState(user?.privacy.showAge ?? true);
  const [incognitoMode, setIncognitoMode] = useState(user?.privacy.incognitoMode ?? false);
  const [allowSquadInvites, setAllowSquadInvites] = useState(user?.privacy.allowSquadInvites ?? true);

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

    const cleanU = username.trim().toLowerCase();
    if (cleanU !== user?.username) {
      const check = checkUsernameAvailability(cleanU);
      if (!check.available) {
        Alert.alert('Invalid Username', check.message);
        return;
      }
    }

    await updateProfile({
      name: name.trim(),
      username: cleanU,
      bio: bio.trim(),
      city: city.trim(),
      age: parseInt(age, 10) || 24,
      avatar,
      activeModes,
      vibeTags,
      privacy: {
        showAge,
        showDistance: true,
        incognitoMode,
        allowSquadInvites,
      },
    });

    router.back();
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
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <Image source={{ uri: avatar }} style={styles.mainAvatar} />
          <Text style={styles.sectionLabel}>Select Avatar Style</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetsRow}>
            {AVATAR_PRESETS.map((url, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.presetChip,
                  avatar === url && styles.presetChipSelected,
                ]}
                onPress={() => setAvatar(url)}
              >
                <Image source={{ uri: url }} style={styles.presetImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Basic Fields */}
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
                placeholderTextColor="#64748B"
              />
            </View>
            <View style={{ width: 100 }}>
              <Text style={styles.inputLabel}>Age</Text>
              <TextInput
                style={styles.input}
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
                placeholderTextColor="#64748B"
              />
            </View>
          </View>
        </View>

        {/* Active Modes Selection */}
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

        {/* Vibe Tags Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Passions & Vibe Tags</Text>
          <Text style={styles.sectionSubtitle}>Tap to add or remove tags</Text>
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

        {/* Privacy & Social Discovery */}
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

        <View style={{ height: 60 }} />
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
    paddingTop: 50,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: '#141724',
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
    paddingVertical: 7,
    borderRadius: Radii.full,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  mainAvatar: {
    width: 86,
    height: 86,
    borderRadius: Radii.full,
    borderWidth: 3,
    borderColor: '#6366F1',
    marginBottom: Spacing.md,
  },
  sectionLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  presetsRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  presetChip: {
    width: 48,
    height: 48,
    borderRadius: Radii.full,
    borderWidth: 2,
    borderColor: 'transparent',
    marginRight: 10,
    overflow: 'hidden',
  },
  presetChipSelected: {
    borderColor: '#6366F1',
    transform: [{ scale: 1.1 }],
  },
  presetImage: {
    width: '100%',
    height: '100%',
  },
  section: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  sectionHeader: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  sectionSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: Spacing.md,
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusMessage: {
    fontSize: 11,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#131625',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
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
  usernameInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131625',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: Radii.md,
  },
  atText: {
    color: '#6366F1',
    fontSize: 15,
    fontWeight: '800',
    paddingLeft: Spacing.md,
    paddingRight: 2,
  },
  usernameInput: {
    flex: 1,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  twoCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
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
    backgroundColor: '#131625',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  modeEmoji: {
    fontSize: 14,
    marginRight: 6,
  },
  modeToggleText: {
    fontSize: 12,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#131625',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  tagChipSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#6366F1',
  },
  tagText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  tagTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  switchTextCol: {
    flex: 1,
    marginRight: 10,
  },
  switchTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  switchDesc: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 2,
  },
});
