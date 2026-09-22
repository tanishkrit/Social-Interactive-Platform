import { ActivityModeKey } from '../theme/colors';

export type ChatType = 'direct' | 'squad' | 'blind_date';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderUsername: string; // e.g. @alex_m
  senderAvatar: string;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}

export interface ChatRoom {
  id: string;
  type: ChatType;
  title: string;
  subtitle?: string;
  avatar: string;
  mode?: ActivityModeKey;
  pinnedActivityId?: string;
  pinnedActivityTitle?: string;
  pinnedActivityTime?: string;
  pinnedActivityVenue?: string;
  participants: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    isHost?: boolean;
  }[];
  lastMessage?: {
    text: string;
    senderName: string;
    timestamp: string;
  };
  unreadCount: number;
  blindDateUnveiled?: boolean;
  blindDateCountdownSec?: number;
}
