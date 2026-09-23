import { ActivityModeKey } from '../theme/colors';

export type TimeFilter = 'all' | 'tonight' | 'this_weekend' | 'upcoming';

export interface GenderQuota {
  enabled: boolean;
  maleSpots?: number;
  femaleSpots?: number;
  openSpots?: number;
}

export interface ParticipantReview {
  rating: number; // 1 to 5 stars
  tags: string[]; // e.g. "Punctual", "Great Energy", "Respectful", "Late arrival", "Flaked"
  note?: string;
  submittedAt: string;
}

export interface ActivityParticipant {
  id: string;
  name: string;
  username: string; // e.g. @sara_adventures
  avatar: string;
  gender?: 'Male' | 'Female' | 'Non-Binary' | string;
  isHost?: boolean;
  attended?: boolean | null; // null = pending/scheduled, true = showed up, false = flaked/no-show
  review?: ParticipantReview;
}

export interface ActivityPricing {
  type: 'Free' | 'Split equally' | 'Host covers' | 'Cover your own' | 'Fixed price';
  amountPerPerson?: number; // e.g. 15
  currency?: string; // '$'
  details?: string; // e.g. "Includes court fee & balls"
}

export interface ActivityItem {
  id: string;
  mode: ActivityModeKey;
  title: string;
  description: string;
  location: string;
  venueName?: string;
  address?: string;
  distanceKm: number;
  dateTime: string;
  endTime?: string;
  duration?: string;
  timeFilter: TimeFilter;
  costSplit: 'Free' | 'Split equally' | 'Host covers' | 'Cover your own' | 'Fixed price';
  pricing?: ActivityPricing;
  spotsAvailable: number;
  spotsTotal: number;
  genderQuota?: GenderQuota;
  coverImage: string;
  status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  host: {
    id: string;
    name: string;
    username: string; // e.g. @marcus_padel
    avatar: string;
    age: number;
    bio: string;
    rating: number;
    hangoutsCompleted: number;
    verified: boolean;
    gender?: string;
  };
  participants: ActivityParticipant[];
  tags: string[];
  isRsvpd?: boolean;
}
