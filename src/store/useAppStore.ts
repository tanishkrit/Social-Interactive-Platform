import { create } from 'zustand';
import { CURRENT_USER, SEED_ACTIVITIES, SEED_BLIND_DATE, SEED_INVITES } from '../data/seedActivities';
import { ActivityListing, BlindDateMatch, ConnectionInvite, UserProfile } from '../types/activity';
import { ActivityModeKey } from '../theme/colors';

export type TimeFilter = 'all' | 'today' | 'weekend' | 'upcoming';

interface AppState {
  activeMode: ActivityModeKey | 'all';
  searchQuery: string;
  timeFilter: TimeFilter;
  activities: ActivityListing[];
  blindDate: BlindDateMatch;
  invites: ConnectionInvite[];
  userProfile: UserProfile;
  savedActivityIds: string[];
  joinedActivityIds: string[];
  activeDetailActivity: ActivityListing | null;
  isCreateModalOpen: boolean;

  // Actions
  setActiveMode: (mode: ActivityModeKey | 'all') => void;
  setSearchQuery: (query: string) => void;
  setTimeFilter: (filter: TimeFilter) => void;
  toggleSaveActivity: (id: string) => void;
  toggleJoinActivity: (id: string) => void;
  createActivity: (item: {
    mode: ActivityModeKey;
    title: string;
    description: string;
    venue: string;
    city: string;
    dateDisplay: string;
    timeDisplay: string;
    maxSpots: number;
    vibes: string[];
    costType: ActivityListing['costType'];
  }) => void;
  acceptInvite: (inviteId: string) => void;
  declineInvite: (inviteId: string) => void;
  advanceBlindDateStage: () => void;
  openDetail: (activity: ActivityListing) => void;
  closeDetail: () => void;
  setCreateModalOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  activeMode: 'all',
  searchQuery: '',
  timeFilter: 'all',
  activities: SEED_ACTIVITIES,
  blindDate: SEED_BLIND_DATE,
  invites: SEED_INVITES,
  userProfile: CURRENT_USER,
  savedActivityIds: ['act_1'],
  joinedActivityIds: ['act_4'],
  activeDetailActivity: null,
  isCreateModalOpen: false,

  setActiveMode: (mode) => set({ activeMode: mode }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setTimeFilter: (timeFilter) => set({ timeFilter }),

  toggleSaveActivity: (id) =>
    set((state) => {
      const isSaved = state.savedActivityIds.includes(id);
      return {
        savedActivityIds: isSaved
          ? state.savedActivityIds.filter((item) => item !== id)
          : [...state.savedActivityIds, id],
      };
    }),

  toggleJoinActivity: (id) =>
    set((state) => {
      const isJoined = state.joinedActivityIds.includes(id);
      const updatedJoined = isJoined
        ? state.joinedActivityIds.filter((item) => item !== id)
        : [...state.joinedActivityIds, id];

      const updatedActivities = state.activities.map((act) => {
        if (act.id === id) {
          const delta = isJoined ? -1 : 1;
          const newCount = Math.max(1, act.attendeesCount + delta);
          return {
            ...act,
            attendeesCount: newCount,
            status: newCount >= act.maxSpots ? ('full' as const) : ('open' as const),
          };
        }
        return act;
      });

      return {
        joinedActivityIds: updatedJoined,
        activities: updatedActivities,
        activeDetailActivity:
          state.activeDetailActivity?.id === id
            ? {
                ...state.activeDetailActivity,
                attendeesCount: isJoined
                  ? Math.max(1, state.activeDetailActivity.attendeesCount - 1)
                  : state.activeDetailActivity.attendeesCount + 1,
              }
            : state.activeDetailActivity,
      };
    }),

  createActivity: (item) =>
    set((state) => {
      const newActivity: ActivityListing = {
        id: `act_${Date.now()}`,
        mode: item.mode,
        title: item.title,
        description: item.description,
        venue: item.venue,
        city: item.city || 'Downtown District',
        distanceKm: 0.8,
        dateDisplay: item.dateDisplay || 'Tonight',
        timeDisplay: item.timeDisplay || '8:00 PM',
        host: state.userProfile,
        attendeesCount: 1,
        maxSpots: item.maxSpots || 3,
        vibes: item.vibes.length > 0 ? item.vibes : ['Fun', 'Good Energy', 'Spontaneous'],
        costType: item.costType || 'split_equally',
        status: 'open',
      };

      return {
        activities: [newActivity, ...state.activities],
        joinedActivityIds: [...state.joinedActivityIds, newActivity.id],
        isCreateModalOpen: false,
      };
    }),

  acceptInvite: (inviteId) =>
    set((state) => ({
      invites: state.invites.map((inv) =>
        inv.id === inviteId ? { ...inv, status: 'accepted' } : inv
      ),
    })),

  declineInvite: (inviteId) =>
    set((state) => ({
      invites: state.invites.map((inv) =>
        inv.id === inviteId ? { ...inv, status: 'declined' } : inv
      ),
    })),

  advanceBlindDateStage: () =>
    set((state) => {
      const nextStage =
        state.blindDate.revealStage === 'mystery'
          ? 'chatting'
          : state.blindDate.revealStage === 'chatting'
          ? 'unveiled'
          : 'mystery';
      return {
        blindDate: {
          ...state.blindDate,
          revealStage: nextStage,
        },
      };
    }),

  openDetail: (activity) => set({ activeDetailActivity: activity }),
  closeDetail: () => set({ activeDetailActivity: null }),
  setCreateModalOpen: (open) => set({ isCreateModalOpen: open }),
}));
