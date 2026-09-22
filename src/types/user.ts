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

export interface PhotoItem {
  id: string;
  url: string;
  caption: string;
}

export interface GoingOutVibes {
  energyLevel: 'Chill & Casual' | 'Moderate Momentum' | 'High Energy & Raving' | 'Spontaneous Wildcard';
  weekendStyle: string; // e.g. "Underground Techno & Sunset Padel"
  billSplitPreference: 'Always split equally' | 'I treat' | 'Pay for what you order' | 'Open to anything';
  spontaneityScale: number; // 0 to 100
  drinkVibe?: string; // e.g. "Craft beer & Mezcal"
  idealFirstHangout?: string; // e.g. "Specialty espresso then a walk or padel match"
}

export interface ProfilePrompt {
  id: string;
  question: string;
  answer: string;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string; // Guaranteed unique handle without spaces, e.g. "alex_m"
  email: string;
  avatar: string;
  photos: string[];
  photosWithCaptions: PhotoItem[]; // 5-7 captioned photo stories
  age: number;
  dob?: string; // YYYY-MM-DD (must be 18+)
  gender?: 'Male' | 'Female' | 'Non-Binary' | 'Prefer not to say' | string;
  occupation?: string;
  languages?: string[];
  city: string;
  bio: string;
  rating: number; // e.g. 4.96
  hangoutsCompleted: number; // e.g. 28
  verified: boolean;
  activeModes: ActivityModeKey[];
  vibeTags: string[]; // e.g. ["Deep House", "Bouldering", "Espresso", "Indie RPGs", "Matcha"]
  goingOutVibes?: GoingOutVibes;
  prompts?: ProfilePrompt[];
  badges: UserBadge[];
  privacy: UserPrivacySettings;
  createdAt: string;
}
