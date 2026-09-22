import { ActivityModeKey } from '../theme/colors';

export type CostSplit = 'split_equally' | 'free' | 'host_treats' | 'byo';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  bio: string;
  isVerified: boolean;
  rating: number;
  completedHangouts: number;
  city: string;
  interests: string[];
  activeModes: ActivityModeKey[];
  badges: string[];
}

export interface ActivityListing {
  id: string;
  mode: ActivityModeKey;
  title: string;
  description: string;
  venue: string;
  city: string;
  distanceKm: number;
  dateDisplay: string;
  timeDisplay: string;
  host: UserProfile;
  coverImage?: string;
  attendeesCount: number;
  maxSpots: number;
  attendeeAvatars?: string[];
  vibes: string[];
  costType: CostSplit;
  status: 'open' | 'filling_up' | 'full';
  coverGradient?: [string, string];
  isJoined?: boolean;
  isSaved?: boolean;
}

export interface BlindDateMatch {
  id: string;
  mysteryAlias: string;
  avatarBlur: string;
  compatibilityScore: number;
  interestsShared: string[];
  revealStage: 'mystery' | 'chatting' | 'unveiled';
  suggestedVenue: string;
  vibeStatement: string;
  secretTrait: string;
  unveilTimeLeft: string;
}

export interface ConnectionInvite {
  id: string;
  activityId: string;
  activityTitle: string;
  mode: ActivityModeKey;
  sender: UserProfile;
  note: string;
  status: 'pending' | 'accepted' | 'declined';
  sentAt: string;
}
