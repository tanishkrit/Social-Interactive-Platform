import { ActivityModeKey } from '../theme/colors';
import { UserProfile } from './user';

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  isOnboarded: boolean;
}

export interface OnboardingDraft {
  name: string;
  username: string;
  age: number;
  dob: string;
  city: string;
  activeModes: ActivityModeKey[];
  avatar: string;
  photos: string[];
  bio: string;
  vibeTags: string[];
}
