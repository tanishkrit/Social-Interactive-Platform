import { ActivityModeKey } from '../theme/colors';

export interface UserBadge {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface UserPrivacySettings {
  showAge: boolean;
  showDistance: boolean;
  incognitoMode: boolean; // Hide from public discovery when active
  allowSquadInvites: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string; // Guaranteed unique handle without spaces, e.g. "alex_m"
  email: string;
  avatar: string;
  photos: string[];
  age: number;
  dob?: string;
  city: string;
  bio: string;
  rating: number; // e.g. 4.96
  hangoutsCompleted: number; // e.g. 28
  verified: boolean;
  activeModes: ActivityModeKey[];
  vibeTags: string[]; // e.g. ["Deep House", "Bouldering", "Espresso", "Indie RPGs", "Matcha"]
  badges: UserBadge[];
  privacy: UserPrivacySettings;
  createdAt: string;
}
