import { create } from 'zustand';
import { ChatRoom, ChatMessage } from '../types/chat';
import { ActivityItem } from '../types/activity';
import { GamingSquad } from '../data/gamingData';
import { SEED_CHAT_ROOMS, SEED_MESSAGES } from '../data/seedChats';
import { useAuthStore } from './useAuthStore';

interface ChatStoreState {
  rooms: ChatRoom[];
  messages: Record<string, ChatMessage[]>;
  activeRoomId: string | null;

  // Actions
  setActiveRoomId: (id: string | null) => void;
  sendMessage: (roomId: string, text: string) => void;
  joinSquadRoom: (activity: ActivityItem) => string;
  joinGamingSquadRoom: (squad: GamingSquad) => string;
  startDirectChat: (targetUser: { id: string; name: string; username: string; avatar: string }) => string;
  unveilBlindDate: (roomId: string) => void;
}

export const useChatStore = create<ChatStoreState>((set, get) => ({
  rooms: SEED_CHAT_ROOMS,
  messages: SEED_MESSAGES,
  activeRoomId: null,

  setActiveRoomId: (id) => {
    set({ activeRoomId: id });
    if (id) {
      // Clear unread count when opening room
      set((state) => ({
        rooms: state.rooms.map((r) => (r.id === id ? { ...r, unreadCount: 0 } : r)),
      }));
    }
  },

  sendMessage: (roomId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const user = useAuthStore.getState().user;
    const senderId = user?.id || 'usr-current';
    const senderName = user?.name || 'You';
    const senderUsername = user?.username ? `@${user.username}` : '@tanish_k';
    const senderAvatar = user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80';

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      senderId,
      senderName,
      senderUsername,
      senderAvatar,
      text: trimmed,
      timestamp: timeString,
    };

    set((state) => {
      const currentMessages = state.messages[roomId] || [];
      const updatedMessages = {
        ...state.messages,
        [roomId]: [...currentMessages, newMsg],
      };

      const updatedRooms = state.rooms.map((room) => {
        if (room.id !== roomId) return room;
        return {
          ...room,
          lastMessage: {
            text: trimmed,
            senderName,
            timestamp: timeString,
          },
        };
      });

      return {
        messages: updatedMessages,
        rooms: updatedRooms,
      };
    });

    // If it's a direct message or squad chat, simulate realistic reply after a delay for live feel
    const currentRoom = get().rooms.find((r) => r.id === roomId);
    if (currentRoom && currentRoom.type === 'direct' && currentRoom.participants.length > 1) {
      const otherPerson = currentRoom.participants.find((p) => p.id !== senderId);
      if (otherPerson) {
        setTimeout(() => {
          const replyMsg: ChatMessage = {
            id: `msg-${Date.now()}-reply`,
            senderId: otherPerson.id,
            senderName: otherPerson.name,
            senderUsername: otherPerson.username.startsWith('@') ? otherPerson.username : `@${otherPerson.username}`,
            senderAvatar: otherPerson.avatar,
            text: `Sounds awesome! Count me in. Can't wait!`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };

          set((s) => ({
            messages: {
              ...s.messages,
              [roomId]: [...(s.messages[roomId] || []), replyMsg],
            },
            rooms: s.rooms.map((r) =>
              r.id === roomId
                ? {
                    ...r,
                    lastMessage: {
                      text: replyMsg.text,
                      senderName: otherPerson.name,
                      timestamp: replyMsg.timestamp,
                    },
                  }
                : r
            ),
          }));
        }, 1200);
      }
    }
  },

  joinSquadRoom: (activity: ActivityItem) => {
    const existing = get().rooms.find((r) => r.pinnedActivityId === activity.id);
    if (existing) {
      return existing.id;
    }

    const newRoomId = `room-${activity.id}`;
    const user = useAuthStore.getState().user;

    const newRoom: ChatRoom = {
      id: newRoomId,
      type: 'squad',
      title: `${activity.title.slice(0, 24)}... Squad`,
      subtitle: `${activity.dateTime} • ${activity.participants.length} members`,
      avatar: activity.coverImage,
      mode: activity.mode,
      pinnedActivityId: activity.id,
      pinnedActivityTitle: activity.title,
      pinnedActivityTime: activity.dateTime,
      pinnedActivityVenue: activity.venueName || activity.location,
      unreadCount: 0,
      participants: [
        ...activity.participants,
        ...(user && !activity.participants.find((p) => p.id === user.id)
          ? [{ id: user.id, name: user.name, username: `@${user.username}`, avatar: user.avatar }]
          : []),
      ],
      lastMessage: {
        text: 'Squad chat initiated. Say hi to the crew!',
        senderName: 'System',
        timestamp: 'Just now',
      },
    };

    const initialSystemMsg: ChatMessage = {
      id: `m-init-${Date.now()}`,
      senderId: 'usr-system',
      senderName: 'DT Squad',
      senderUsername: 'system',
      senderAvatar: '',
      text: `🎉 Squad confirmed for "${activity.title}". Discuss meeting spot and arrival times here!`,
      timestamp: 'Just now',
      isSystem: true,
    };

    set((state) => ({
      rooms: [newRoom, ...state.rooms],
      messages: {
        ...state.messages,
        [newRoomId]: [initialSystemMsg],
      },
    }));

    return newRoomId;
  },

  joinGamingSquadRoom: (squad: GamingSquad) => {
    const existing = get().rooms.find((r) => r.pinnedActivityId === squad.id);
    if (existing) {
      return existing.id;
    }

    const newRoomId = `room-gaming-${squad.id}`;
    const user = useAuthStore.getState().user;

    const participants = [
      {
        id: squad.host.id,
        name: squad.host.name,
        username: squad.host.username.startsWith('@') ? squad.host.username : `@${squad.host.username}`,
        avatar: squad.host.avatar,
        isHost: true,
      },
      ...squad.members
        .filter((m) => m.id !== squad.host.id)
        .map((m) => ({
          id: m.id,
          name: m.name,
          username: `@${m.name.toLowerCase().replace(/\s+/g, '_')}`,
          avatar: m.avatar,
        })),
      ...(user &&
      !squad.members.some((m) => m.id === user.id) &&
      squad.host.id !== user.id
        ? [{ id: user.id, name: user.name, username: `@${user.username}`, avatar: user.avatar }]
        : []),
    ];

    const newRoom: ChatRoom = {
      id: newRoomId,
      type: 'squad',
      title: `${squad.gameName}: ${squad.title}`,
      subtitle: `🎮 ${squad.scheduledTime} • ${squad.platform}`,
      avatar: squad.gameCover,
      mode: 'gaming',
      pinnedActivityId: squad.id,
      pinnedActivityTitle: squad.title,
      pinnedActivityTime: squad.scheduledTime,
      pinnedActivityVenue: `${squad.gameName} (${squad.platform}) • Voice: ${squad.voiceReq}`,
      unreadCount: 0,
      participants,
      lastMessage: {
        text: `🎮 Squad assembled for ${squad.gameName}! Drop in and say hi.`,
        senderName: 'System',
        timestamp: 'Just now',
      },
    };

    const initialSystemMsg: ChatMessage = {
      id: `m-init-${Date.now()}`,
      senderId: 'usr-system',
      senderName: 'Squad HQ',
      senderUsername: 'system',
      senderAvatar: '',
      text: `🎮 Welcome to the squad for "${squad.title}" (${squad.gameName})!
⏰ Session Timing: ${squad.scheduledTime}
🎙️ Comms: ${squad.voiceReq}
🎯 Objective: ${squad.missionObjective}`,
      timestamp: 'Just now',
      isSystem: true,
    };

    set((state) => ({
      rooms: [newRoom, ...state.rooms],
      messages: {
        ...state.messages,
        [newRoomId]: [initialSystemMsg],
      },
    }));

    return newRoomId;
  },

  startDirectChat: (targetUser) => {
    const user = useAuthStore.getState().user;
    const existing = get().rooms.find(
      (r) => r.type === 'direct' && r.participants.some((p) => p.id === targetUser.id)
    );

    if (existing) {
      return existing.id;
    }

    const newRoomId = `dm-${targetUser.id}-${Date.now()}`;
    const newRoom: ChatRoom = {
      id: newRoomId,
      type: 'direct',
      title: targetUser.name,
      subtitle: targetUser.username.startsWith('@') ? targetUser.username : `@${targetUser.username}`,
      avatar: targetUser.avatar,
      unreadCount: 0,
      participants: [
        {
          id: targetUser.id,
          name: targetUser.name,
          username: targetUser.username.startsWith('@') ? targetUser.username : `@${targetUser.username}`,
          avatar: targetUser.avatar,
        },
        {
          id: user?.id || 'usr-current',
          name: user?.name || 'You',
          username: user?.username ? `@${user.username}` : '@tanish_k',
          avatar: user?.avatar || '',
        },
      ],
      lastMessage: {
        text: 'Chat started',
        senderName: 'System',
        timestamp: 'Just now',
      },
    };

    set((state) => ({
      rooms: [newRoom, ...state.rooms],
      messages: {
        ...state.messages,
        [newRoomId]: [
          {
            id: `msg-direct-${Date.now()}`,
            senderId: 'usr-system',
            senderName: 'System',
            senderUsername: 'system',
            senderAvatar: '',
            text: `👋 Direct connection with ${targetUser.name} (${targetUser.username.startsWith('@') ? targetUser.username : `@${targetUser.username}`}).`,
            timestamp: 'Just now',
            isSystem: true,
          },
        ],
      },
    }));

    return newRoomId;
  },

  unveilBlindDate: (roomId: string) => {
    set((state) => {
      const room = state.rooms.find((r) => r.id === roomId);
      if (!room) return state;

      const unveilMsg: ChatMessage = {
        id: `m-unveil-${Date.now()}`,
        senderId: 'usr-system',
        senderName: 'Mystery Reveal',
        senderUsername: 'system',
        senderAvatar: '',
        text: '✨ Mutual reveal complete! Identities and photos are now visible. Have an unforgettable hangout!',
        timestamp: 'Just now',
        isSystem: true,
      };

      const updatedRooms = state.rooms.map((r) => {
        if (r.id !== roomId) return r;
        return {
          ...r,
          title: 'Elena Rostova & You',
          subtitle: '@elena_dj • Unveiled Match',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
          blindDateUnveiled: true,
        };
      });

      return {
        rooms: updatedRooms,
        messages: {
          ...state.messages,
          [roomId]: [...(state.messages[roomId] || []), unveilMsg],
        },
      };
    });
  },
}));
