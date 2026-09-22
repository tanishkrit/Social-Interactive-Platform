import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile } from '../types/user';
import { OnboardingDraft } from '../types/auth';
import { DEFAULT_USER_PROFILE, TAKEN_USERNAMES } from '../data/seedUsers';

interface AuthStoreState {
  isAuthenticated: boolean;
  isOnboarded: boolean;
  token: string | null;
  user: UserProfile | null;
  isLoading: boolean;
  
  // Actions
  initializeAuth: () => Promise<void>;
  checkUsernameAvailability: (username: string) => { available: boolean; message: string };
  signUp: (email: string, pass: string) => Promise<boolean>;
  login: (email: string, pass: string) => Promise<boolean>;
  completeOnboarding: (draft: OnboardingDraft) => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  logout: () => Promise<void>;
}

const STORAGE_KEY_USER = '@dt_auth_user_v1';
const STORAGE_KEY_TOKEN = '@dt_auth_token_v1';
const STORAGE_KEY_ONBOARDED = '@dt_auth_onboarded_v1';

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  isAuthenticated: true, // Default to true for instant preview, can log in/out anytime
  isOnboarded: true,
  token: 'mock_firebase_id_token_xyz890',
  user: DEFAULT_USER_PROFILE,
  isLoading: false,

  initializeAuth: async () => {
    try {
      set({ isLoading: true });
      const [savedUser, savedToken, savedOnboarded] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEY_USER),
        AsyncStorage.getItem(STORAGE_KEY_TOKEN),
        AsyncStorage.getItem(STORAGE_KEY_ONBOARDED),
      ]);

      if (savedUser && savedToken) {
        set({
          user: JSON.parse(savedUser),
          token: savedToken,
          isAuthenticated: true,
          isOnboarded: savedOnboarded === 'true',
          isLoading: false,
        });
      } else {
        // Fallback to default user
        set({
          user: DEFAULT_USER_PROFILE,
          token: 'mock_firebase_token',
          isAuthenticated: true,
          isOnboarded: true,
          isLoading: false,
        });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  checkUsernameAvailability: (rawUsername: string) => {
    const username = rawUsername.trim().toLowerCase().replace(/^@/, '');
    
    if (!username) {
      return { available: false, message: 'Username is required' };
    }
    if (username.length < 3) {
      return { available: false, message: 'Must be at least 3 characters' };
    }
    if (username.length > 20) {
      return { available: false, message: 'Cannot exceed 20 characters' };
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return { available: false, message: 'Letters, numbers, and underscores only' };
    }
    if (TAKEN_USERNAMES.has(username)) {
      return { available: false, message: `@${username} is already taken` };
    }
    return { available: true, message: `@${username} is available!` };
  },

  signUp: async (email: string) => {
    set({ isLoading: true });
    // Simulate Firebase Auth createUserWithEmailAndPassword
    await new Promise((r) => setTimeout(r, 600));
    const token = `firebase_token_${Date.now()}`;
    set({
      isAuthenticated: true,
      isOnboarded: false, // New user needs onboarding!
      token,
      isLoading: false,
    });
    await AsyncStorage.setItem(STORAGE_KEY_TOKEN, token);
    await AsyncStorage.setItem(STORAGE_KEY_ONBOARDED, 'false');
    return true;
  },

  login: async (email: string) => {
    set({ isLoading: true });
    // Simulate Firebase Auth signInWithEmailAndPassword
    await new Promise((r) => setTimeout(r, 600));
    const token = `firebase_token_${Date.now()}`;
    const user = { ...DEFAULT_USER_PROFILE, email };
    set({
      isAuthenticated: true,
      isOnboarded: true,
      token,
      user,
      isLoading: false,
    });
    await AsyncStorage.setItem(STORAGE_KEY_TOKEN, token);
    await AsyncStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    await AsyncStorage.setItem(STORAGE_KEY_ONBOARDED, 'true');
    return true;
  },

  completeOnboarding: async (draft: OnboardingDraft) => {
    const cleanUsername = draft.username.trim().toLowerCase().replace(/^@/, '');
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: draft.name,
      username: cleanUsername,
      email: get().user?.email || `${cleanUsername}@dt.app`,
      avatar: draft.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
      photos: draft.photos.length > 0 ? draft.photos : [draft.avatar],
      photosWithCaptions: (draft.photos.length > 0 ? draft.photos : [draft.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80']).map((url, i) => ({
        id: `p-${i}`,
        url,
        caption: 'Social hangout memory',
      })),
      age: draft.age || 24,
      dob: draft.dob,
      city: draft.city || 'Downtown Metro',
      bio: draft.bio || 'Ready for social adventures and meeting new people.',
      rating: 5.0,
      hangoutsCompleted: 0,
      verified: false,
      activeModes: draft.activeModes.length > 0 ? draft.activeModes : ['clubbing', 'sports'],
      vibeTags: draft.vibeTags.length > 0 ? draft.vibeTags : ['Live Music', 'Padel'],
      goingOutVibes: {
        energyLevel: 'Moderate Momentum',
        weekendStyle: 'Casual weekend hangouts & live events',
        billSplitPreference: 'Always split equally',
        spontaneityScale: 75,
        drinkVibe: 'Craft cocktails & coffee',
        idealFirstHangout: 'Coffee and a walk or casual sports',
      },
      prompts: [
        {
          id: 'p1',
          question: 'The best way to invite me out is...',
          answer: 'Pitch something active or fun with good music and good food.',
        },
      ],
      badges: [{ id: 'b-new', name: 'Fresh Face', icon: 'sparkles', color: '#6366F1' }],
      privacy: {
        showAge: true,
        showDistance: true,
        incognitoMode: false,
        allowSquadInvites: true,
      },
      createdAt: new Date().toISOString(),
    };

    TAKEN_USERNAMES.add(cleanUsername);

    set({
      user: newUser,
      isOnboarded: true,
      isAuthenticated: true,
    });

    await AsyncStorage.setItem(STORAGE_KEY_USER, JSON.stringify(newUser));
    await AsyncStorage.setItem(STORAGE_KEY_ONBOARDED, 'true');
  },

  updateProfile: async (updates: Partial<UserProfile>) => {
    const currentUser = get().user;
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    if (updates.username && updates.username !== currentUser.username) {
      TAKEN_USERNAMES.delete(currentUser.username);
      TAKEN_USERNAMES.add(updates.username.toLowerCase());
    }
    set({ user: updated });
    await AsyncStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
  },

  logout: async () => {
    set({
      isAuthenticated: false,
      isOnboarded: false,
      user: null,
      token: null,
    });
    await AsyncStorage.removeItem(STORAGE_KEY_USER);
    await AsyncStorage.removeItem(STORAGE_KEY_TOKEN);
    await AsyncStorage.removeItem(STORAGE_KEY_ONBOARDED);
  },
}));
