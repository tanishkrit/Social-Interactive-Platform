import { create } from 'zustand';
import { ActivityItem, TimeFilter } from '../types/activity';
import { ActivityModeKey } from '../theme/colors';
import { SEED_ACTIVITIES } from '../data/seedActivities';
import { useAuthStore } from './useAuthStore';
import { useChatStore } from './useChatStore';

interface AppStoreState {
  activities: ActivityItem[];
  selectedMode: ActivityModeKey | null;
  selectedTimeFilter: TimeFilter;
  searchQuery: string;

  // Actions
  setSelectedMode: (mode: ActivityModeKey | null) => void;
  setSelectedTimeFilter: (filter: TimeFilter) => void;
  setSearchQuery: (query: string) => void;
  toggleRsvp: (activityId: string) => void;
  createActivity: (activity: Omit<ActivityItem, 'id' | 'host' | 'participants'>) => ActivityItem;
}

export const useAppStore = create<AppStoreState>((set, get) => ({
  activities: SEED_ACTIVITIES,
  selectedMode: null,
  selectedTimeFilter: 'all',
  searchQuery: '',

  setSelectedMode: (mode) => set({ selectedMode: mode }),
  setSelectedTimeFilter: (filter) => set({ selectedTimeFilter: filter }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleRsvp: (activityId: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    set((state) => {
      const updated = state.activities.map((act) => {
        if (act.id !== activityId) return act;
        const alreadyRsvpd = !!act.isRsvpd;
        const newIsRsvpd = !alreadyRsvpd;

        let participants = [...act.participants];
        let spotsAvailable = act.spotsAvailable;

        if (newIsRsvpd) {
          participants.push({
            id: user.id,
            name: user.name,
            username: user.username,
            avatar: user.avatar,
          });
          spotsAvailable = Math.max(0, spotsAvailable - 1);
          // Auto-join or create chat room for this activity
          setTimeout(() => {
            useChatStore.getState().joinSquadRoom(act);
          }, 50);
        } else {
          participants = participants.filter((p) => p.id !== user.id);
          spotsAvailable = Math.min(act.spotsTotal, spotsAvailable + 1);
        }

        return {
          ...act,
          isRsvpd: newIsRsvpd,
          participants,
          spotsAvailable,
        };
      });

      return { activities: updated };
    });
  },

  createActivity: (newActData) => {
    const user = useAuthStore.getState().user;
    const hostUser = user || {
      id: 'usr-current',
      name: 'Host',
      username: 'host',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
      age: 25,
      bio: 'Ready to connect!',
      rating: 5.0,
      hangoutsCompleted: 1,
      verified: true,
    };

    const newActivity: ActivityItem = {
      ...newActData,
      id: `act-${Date.now()}`,
      isRsvpd: true,
      host: {
        id: hostUser.id,
        name: hostUser.name,
        username: hostUser.username,
        avatar: hostUser.avatar,
        age: hostUser.age || 25,
        bio: hostUser.bio || '',
        rating: hostUser.rating || 5.0,
        hangoutsCompleted: hostUser.hangoutsCompleted || 0,
        verified: hostUser.verified || false,
      },
      participants: [
        {
          id: hostUser.id,
          name: hostUser.name,
          username: hostUser.username,
          avatar: hostUser.avatar,
          isHost: true,
        },
      ],
    };

    set((state) => ({
      activities: [newActivity, ...state.activities],
    }));

    // Auto-create chat room for this new activity
    useChatStore.getState().joinSquadRoom(newActivity);

    return newActivity;
  },
}));
