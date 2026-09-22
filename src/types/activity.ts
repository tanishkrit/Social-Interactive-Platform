import { ActivityModeKey } from '../theme/colors';

export type TimeFilter = 'all' | 'tonight' | 'this_weekend' | 'upcoming';

export interface ActivityParticipant {
  id: string;
  name: string;
  username: string; // e.g. @sara_adventures
  avatar: string;
  isHost?: boolean;
}

export interface ActivityItem {
  id: string;
  mode: ActivityModeKey;
  title: string;
  description: string;
  location: string;
  venueName?: string;
  distanceKm: number;
  dateTime: string;
  timeFilter: TimeFilter;
  costSplit: 'Free' | 'Split equally' | 'Host covers' | 'Cover your own';
  spotsAvailable: number;
  spotsTotal: number;
  coverImage: string;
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
  };
  participants: ActivityParticipant[];
  tags: string[];
  isRsvpd?: boolean;
}
