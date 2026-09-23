import { create } from 'zustand';
import { ActivityItem, TimeFilter } from '../types/activity';
import { ActivityModeKey } from '../theme/colors';
import { SEED_ACTIVITIES } from '../data/seedActivities';
import { useAuthStore } from './useAuthStore';
import { useChatStore } from './useChatStore';
import {
  GamingSquad,
  GamingBuddy,
  MissionInvite,
  SEED_GAMING_SQUADS,
  SEED_GAMING_BUDDIES,
} from '../data/gamingData';

interface AppStoreState {
  activities: ActivityItem[];
  selectedMode: ActivityModeKey | null;
  selectedTimeFilter: TimeFilter;
  searchQuery: string;

  // Gaming State
  gamingSquads: GamingSquad[];
  gamingBuddies: GamingBuddy[];
  sentMissionInvites: MissionInvite[];

  // Actions
  setSelectedMode: (mode: ActivityModeKey | null) => void;
  setSelectedTimeFilter: (filter: TimeFilter) => void;
  setSearchQuery: (query: string) => void;
  toggleRsvp: (activityId: string) => { success: boolean; message?: string };
  submitHangoutReviews: (
    activityId: string,
    reviews: Record<
      string,
      { attended: boolean; rating: number; tags: string[]; note?: string }
    >
  ) => void;
  endHangout: (activityId: string) => void;
  createActivity: (activity: Omit<ActivityItem, 'id' | 'host' | 'participants'>) => ActivityItem;

  // Gaming Actions
  addGamingSquad: (
    squad: Omit<GamingSquad, 'id' | 'host' | 'members' | 'currentSpots' | 'isUserJoined'>
  ) => GamingSquad;
  toggleJoinGamingSquad: (squadId: string) => { success: boolean; message?: string };
  sendMissionInvite: (
    invite: Omit<MissionInvite, 'id' | 'senderId' | 'senderName' | 'status' | 'timestamp'>
  ) => MissionInvite;
}

export const useAppStore = create<AppStoreState>((set, get) => ({
  activities: SEED_ACTIVITIES,
  selectedMode: null,
  selectedTimeFilter: 'all',
  searchQuery: '',

  // Gaming Initial State
  gamingSquads: SEED_GAMING_SQUADS,
  gamingBuddies: SEED_GAMING_BUDDIES,
  sentMissionInvites: [],

  setSelectedMode: (mode) => set({ selectedMode: mode }),
  setSelectedTimeFilter: (filter) => set({ selectedTimeFilter: filter }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleRsvp: (activityId: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return { success: false, message: 'Please sign in to join hangouts.' };

    const activity = get().activities.find((a) => a.id === activityId);
    if (!activity) return { success: false, message: 'Activity not found.' };

    const alreadyRsvpd = !!activity.isRsvpd;
    const userGender = user.gender || 'Male';

    // If joining (not leaving), validate gender quota if enabled
    if (!alreadyRsvpd && activity.genderQuota?.enabled) {
      const { maleSpots = 0, femaleSpots = 0 } = activity.genderQuota;

      if (userGender === 'Male') {
        const currentMales = activity.participants.filter(
          (p) => (p.gender || 'Male').toLowerCase() === 'male'
        ).length;
        if (maleSpots > 0 && currentMales >= maleSpots) {
          return {
            success: false,
            message: `Male spots are full (${currentMales}/${maleSpots} spots filled).`,
          };
        }
      } else if (userGender === 'Female') {
        const currentFemales = activity.participants.filter(
          (p) => (p.gender || '').toLowerCase() === 'female'
        ).length;
        if (femaleSpots > 0 && currentFemales >= femaleSpots) {
          return {
            success: false,
            message: `Female spots are full (${currentFemales}/${femaleSpots} spots filled).`,
          };
        }
      }
    }

    set((state) => {
      const updated = state.activities.map((act) => {
        if (act.id !== activityId) return act;
        const newIsRsvpd = !alreadyRsvpd;

        let participants = [...act.participants];
        let spotsAvailable = act.spotsAvailable;

        if (newIsRsvpd) {
          participants.push({
            id: user.id,
            name: user.name,
            username: user.username,
            avatar: user.avatar,
            gender: userGender,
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

    return {
      success: true,
      message: alreadyRsvpd ? 'You left the hangout.' : "You're Down! Added to squad chat.",
    };
  },

  submitHangoutReviews: (activityId, reviews) => {
    set((state) => {
      const updated = state.activities.map((act) => {
        if (act.id !== activityId) return act;

        const updatedParticipants = act.participants.map((p) => {
          const rev = reviews[p.id];
          if (!rev) return p;

          return {
            ...p,
            attended: rev.attended,
            review: {
              rating: rev.rating,
              tags: rev.tags,
              note: rev.note,
              submittedAt: new Date().toISOString(),
            },
          };
        });

        return {
          ...act,
          status: 'completed' as const,
          participants: updatedParticipants,
        };
      });

      return { activities: updated };
    });
  },

  endHangout: (activityId) => {
    set((state) => ({
      activities: state.activities.map((act) =>
        act.id === activityId ? { ...act, status: 'ongoing' as const } : act
      ),
    }));
  },

  createActivity: (newActData) => {
    const user = useAuthStore.getState().user;
    const hostUser = user || {
      id: 'usr-current',
      name: 'Host',
      username: 'host',
      avatar:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
      age: 25,
      bio: 'Ready to connect!',
      rating: 5.0,
      hangoutsCompleted: 1,
      verified: true,
      gender: 'Male',
    };

    const newActivity: ActivityItem = {
      ...newActData,
      id: `act-${Date.now()}`,
      isRsvpd: true,
      status: 'upcoming',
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
        gender: hostUser.gender || 'Male',
      },
      participants: [
        {
          id: hostUser.id,
          name: hostUser.name,
          username: hostUser.username,
          avatar: hostUser.avatar,
          isHost: true,
          gender: hostUser.gender || 'Male',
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

  addGamingSquad: (newSquadData) => {
    const user = useAuthStore.getState().user;
    const hostUser = user || {
      id: 'usr-current',
      name: 'Host Gamer',
      username: 'gamer_host',
      avatar:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
    };

    const newSquad: GamingSquad = {
      ...newSquadData,
      id: `squad-${Date.now()}`,
      host: {
        id: hostUser.id,
        name: hostUser.name,
        username: hostUser.username,
        avatar: hostUser.avatar,
        rank: newSquadData.minRank || 'Gamer',
      },
      currentSpots: 1,
      isUserJoined: true,
      members: [
        {
          id: hostUser.id,
          name: hostUser.name,
          avatar: hostUser.avatar,
          rank: newSquadData.minRank || 'Host',
          role: 'Squad Leader',
        },
      ],
    };

    set((state) => ({
      gamingSquads: [newSquad, ...state.gamingSquads],
    }));

    return newSquad;
  },

  toggleJoinGamingSquad: (squadId: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return { success: false, message: 'Please sign in to join squads.' };

    const squad = get().gamingSquads.find((s) => s.id === squadId);
    if (!squad) return { success: false, message: 'Squad not found.' };

    const isJoined = !!squad.isUserJoined;

    if (!isJoined && squad.currentSpots >= squad.totalSpots) {
      return { success: false, message: 'This squad is already full!' };
    }

    set((state) => ({
      gamingSquads: state.gamingSquads.map((s) => {
        if (s.id !== squadId) return s;
        const newJoined = !isJoined;
        let members = [...s.members];
        let currentSpots = s.currentSpots;

        if (newJoined) {
          members.push({
            id: user.id,
            name: user.name,
            avatar: user.avatar,
            rank: s.minRank,
            role: 'Member',
          });
          currentSpots = Math.min(s.totalSpots, currentSpots + 1);
        } else {
          members = members.filter((m) => m.id !== user.id);
          currentSpots = Math.max(1, currentSpots - 1);
        }

        return {
          ...s,
          isUserJoined: newJoined,
          members,
          currentSpots,
        };
      }),
    }));

    return {
      success: true,
      message: isJoined ? 'Left squad' : 'Joined squad! Check Discord / In-game voice.',
    };
  },

  sendMissionInvite: (inviteData) => {
    const user = useAuthStore.getState().user;
    const sender = user || {
      id: 'usr-current',
      name: 'Player One',
    };

    const newInvite: MissionInvite = {
      ...inviteData,
      id: `invite-${Date.now()}`,
      senderId: sender.id,
      senderName: sender.name,
      status: 'pending',
      timestamp: 'Just now',
    };

    set((state) => ({
      sentMissionInvites: [newInvite, ...state.sentMissionInvites],
    }));

    return newInvite;
  },
}));
