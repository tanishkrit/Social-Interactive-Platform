import { create } from 'zustand';
import { UserProfile } from '../types/user';
import { SEED_USERS } from '../data/seedUsers';
import { useChatStore } from './useChatStore';
import { useAuthStore } from './useAuthStore';

export interface RestaurantVenue {
  id: string;
  name: string;
  cuisine: string;
  price: '$$' | '$$$' | '$$$$';
  rating: number;
  neighborhood: string;
  address: string;
  image: string;
  tags: string[];
  signatureItem: string;
  availableSlots: string[];
}

export interface SpeedChatMessage {
  id: string;
  sender: 'me' | 'partner' | 'system';
  text: string;
  timestamp: string;
}

export interface SpeedChatPartner {
  id: string;
  pseudonym: string;
  gender: string;
  age: number;
  vibeTags: string[];
  compatibilityScore: number;
  veiledAvatar: string;
  realUser: UserProfile;
}

export const CURATED_RESTAURANTS: RestaurantVenue[] = [
  {
    id: 'rest-1',
    name: 'Osteria Del Corso',
    cuisine: 'Modern Northern Italian & Natural Wines',
    price: '$$$',
    rating: 4.9,
    neighborhood: 'Old Town Arts District',
    address: '412 Bell Street, Loft 3',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    tags: ['Candlelight', 'Handmade Pasta', 'Jazz Vinyl'],
    signatureItem: 'Truffle Agnolotti & Sicilian Orange Wine',
    availableSlots: ['Tonight, 8:00 PM', 'Tomorrow, 7:30 PM', 'Saturday, 8:30 PM'],
  },
  {
    id: 'rest-2',
    name: 'Lumina Skyline Lounge',
    cuisine: 'Rooftop Craft Cocktails & Japanese Tapas',
    price: '$$$$',
    rating: 4.95,
    neighborhood: 'Downtown Financial Hub',
    address: '88 Grand Avenue, 34th Floor',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    tags: ['Panoramic View', 'Deep House Beats', 'Speakeasy Entrance'],
    signatureItem: 'Yuzu Mezcalita & Wagyu Skewers',
    availableSlots: ['Tonight, 9:00 PM', 'Tomorrow, 8:00 PM', 'Friday, 9:30 PM'],
  },
  {
    id: 'rest-3',
    name: 'Apotheke Secret Speakeasy',
    cuisine: 'Botanical Mixology & French Charcuterie',
    price: '$$$',
    rating: 4.88,
    neighborhood: 'Bayside Marina Pier',
    address: 'Hidden behind Chinatown Pharmacy, Alley 9',
    image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&auto=format&fit=crop&q=80',
    tags: ['Secret Password', 'Dimmed Lighting', 'Intimate Seating'],
    signatureItem: 'Smoked Rosemary Old Fashioned & Truffle Brie',
    availableSlots: ['Tonight, 8:30 PM', 'Thursday, 7:00 PM', 'Saturday, 9:00 PM'],
  },
  {
    id: 'rest-4',
    name: 'Komorebi Omakase Counter',
    cuisine: 'Tokyo-style Edomae Sushi & Rare Sakes',
    price: '$$$$',
    rating: 4.98,
    neighborhood: 'Waterfront Boardwalk',
    address: '102 Marina Promenade',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop&q=80',
    tags: ['8 Seats Only', 'Chef Counter', 'Minimalist'],
    signatureItem: '12-Course Seasonal Nigiri Experience',
    availableSlots: ['Tomorrow, 7:00 PM', 'Friday, 8:00 PM', 'Sunday, 6:30 PM'],
  },
];

export const RAPID_ICEBREAKERS = [
  '⚡ What is your most controversial food opinion?',
  '✈️ If we got 2 free plane tickets right now, where are we flying?',
  '🎧 What song is an instant green flag on someone’s playlist?',
  '🍸 Go-to order at 11:30 PM on a Saturday night?',
  '🎾 Morning sports & iced matcha OR late-night underground rave?',
  '🍕 Best spot in town that nobody knows about yet?',
  '🔥 What is the most spontaneous thing you did in the last 6 months?',
  '🎬 One movie or TV show you can rewatch infinite times?',
  '🏆 Would you rather survive a 10k run with me or a 2-hour escape room?',
  '✨ What is an instant vibe-check fail for you on a first hangout?',
];

interface BlindDateState {
  // Speed Chat
  speedChatStatus: 'idle' | 'matching' | 'chatting' | 'decision' | 'matched' | 'declined';
  speedChatTimeLeft: number;
  currentPartner: SpeedChatPartner | null;
  speedChatMessages: SpeedChatMessage[];
  currentIcebreakerIndex: number;
  userDecision: 'yes' | 'no' | null;
  partnerDecision: 'yes' | 'no' | null;
  unveiledChatRoomId: string | null;

  // Restaurant Match
  selectedVenue: RestaurantVenue | null;
  selectedSlot: string | null;
  restaurantMatchStatus: 'idle' | 'pairing' | 'confirmed';
  restaurantMysteryPartner: SpeedChatPartner | null;

  // Actions
  startSpeedChatMatch: () => void;
  sendSpeedChatMessage: (text: string) => void;
  tickTimer: () => void;
  nextIcebreaker: () => void;
  openDecisionModal: () => void;
  submitSpeedChatDecision: (decision: 'yes' | 'no') => void;
  resetSpeedChat: () => void;

  selectVenueAndSlot: (venue: RestaurantVenue, slot: string) => void;
  confirmRestaurantMysteryMatch: () => void;
  resetRestaurantMatch: () => void;
}

export const useBlindDateStore = create<BlindDateState>((set, get) => ({
  speedChatStatus: 'idle',
  speedChatTimeLeft: 120,
  currentPartner: null,
  speedChatMessages: [],
  currentIcebreakerIndex: 0,
  userDecision: null,
  partnerDecision: null,
  unveiledChatRoomId: null,

  selectedVenue: null,
  selectedSlot: null,
  restaurantMatchStatus: 'idle',
  restaurantMysteryPartner: null,

  startSpeedChatMatch: () => {
    set({
      speedChatStatus: 'matching',
      speedChatTimeLeft: 120,
      speedChatMessages: [],
      userDecision: null,
      partnerDecision: null,
      unveiledChatRoomId: null,
      currentIcebreakerIndex: Math.floor(Math.random() * RAPID_ICEBREAKERS.length),
    });

    // Pick an opposite gender seed user for authentic companion chemistry
    const currentUser = useAuthStore.getState().user;
    const targetGender = currentUser?.gender === 'Female' ? 'Male' : 'Female';
    const allSeedUsers = Object.values(SEED_USERS);
    const candidate =
      allSeedUsers.find((u) => u.gender === targetGender && u.id !== currentUser?.id) ||
      allSeedUsers[0];

    const partner: SpeedChatPartner = {
      id: candidate.id,
      pseudonym: `Mystery Vibe #${Math.floor(100 + Math.random() * 900)}`,
      gender: candidate.gender || 'Companion',
      age: candidate.age,
      vibeTags: candidate.vibeTags.slice(0, 3),
      compatibilityScore: 92 + Math.floor(Math.random() * 7),
      veiledAvatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=20',
      realUser: candidate,
    };

    setTimeout(() => {
      const initialSystemMsg: SpeedChatMessage = {
        id: `sys-${Date.now()}`,
        sender: 'system',
        text: `⚡ Paired! You have 2:00 to feel the spark. Break the ice below!`,
        timestamp: 'Just now',
      };

      const partnerGreeting: SpeedChatMessage = {
        id: `p-${Date.now()}`,
        sender: 'partner',
        text: `Hey! Love the spontaneous vibe here. Ready for rapid-fire? 🔥`,
        timestamp: 'Just now',
      };

      set({
        speedChatStatus: 'chatting',
        currentPartner: partner,
        speedChatMessages: [initialSystemMsg, partnerGreeting],
      });
    }, 2200);
  },

  sendSpeedChatMessage: (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newMsg: SpeedChatMessage = {
      id: `me-${Date.now()}`,
      sender: 'me',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    set((state) => ({
      speedChatMessages: [...state.speedChatMessages, newMsg],
    }));

    // Partner rapid response simulation
    const partner = get().currentPartner;
    if (!partner) return;

    setTimeout(() => {
      const partnerReplies = [
        `Haha totally agree! That's such a high-tier answer 🙌`,
        `100%! I was hoping you'd say that. Instant points in my book.`,
        `Wait, really? That's wild! We definitely need to test that theory in real life.`,
        `Count me in. My weekend plans just got a lot more interesting! 😄`,
        `No way, me too! What's your go-to spot for that around downtown?`,
      ];
      const replyText = partnerReplies[Math.floor(Math.random() * partnerReplies.length)];

      const partnerMsg: SpeedChatMessage = {
        id: `p-${Date.now()}`,
        sender: 'partner',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      set((state) => ({
        speedChatMessages: [...state.speedChatMessages, partnerMsg],
      }));
    }, 1800);
  },

  tickTimer: () => {
    const { speedChatTimeLeft, speedChatStatus } = get();
    if (speedChatStatus !== 'chatting') return;

    if (speedChatTimeLeft <= 1) {
      set({ speedChatTimeLeft: 0, speedChatStatus: 'decision' });
    } else {
      set({ speedChatTimeLeft: speedChatTimeLeft - 1 });
    }
  },

  nextIcebreaker: () => {
    set((state) => ({
      currentIcebreakerIndex: (state.currentIcebreakerIndex + 1) % RAPID_ICEBREAKERS.length,
    }));
  },

  openDecisionModal: () => {
    set({ speedChatStatus: 'decision' });
  },

  submitSpeedChatDecision: (decision: 'yes' | 'no') => {
    const { currentPartner } = get();
    if (!currentPartner) return;

    // Simulate partner decision: Partner says 'yes' 85% of time for exciting match UX
    const partnerChoice = Math.random() < 0.85 ? 'yes' : 'no';

    set({
      userDecision: decision,
      partnerDecision: partnerChoice,
    });

    if (decision === 'yes' && partnerChoice === 'yes') {
      // It's a mutual match! Create permanent room in useChatStore
      const chatStore = useChatStore.getState();
      const newRoomId = chatStore.startDirectChat({
        id: currentPartner.realUser.id,
        name: currentPartner.realUser.name,
        username: currentPartner.realUser.username,
        avatar: currentPartner.realUser.avatar,
      });

      // Send initial mutual match message
      chatStore.sendMessage(
        newRoomId,
        `🎉 2-Minute Speed Chat Match! Connected from Blind Date Chemistry arena.`
      );

      set({
        speedChatStatus: 'matched',
        unveiledChatRoomId: newRoomId,
      });
    } else {
      set({
        speedChatStatus: 'declined',
      });
    }
  },

  resetSpeedChat: () => {
    set({
      speedChatStatus: 'idle',
      speedChatTimeLeft: 120,
      currentPartner: null,
      speedChatMessages: [],
      userDecision: null,
      partnerDecision: null,
      unveiledChatRoomId: null,
    });
  },

  selectVenueAndSlot: (venue: RestaurantVenue, slot: string) => {
    set({
      selectedVenue: venue,
      selectedSlot: slot,
    });
  },

  confirmRestaurantMysteryMatch: () => {
    const { selectedVenue, selectedSlot } = get();
    if (!selectedVenue || !selectedSlot) return;

    set({ restaurantMatchStatus: 'pairing' });

    // Pick opposite gender companion
    const currentUser = useAuthStore.getState().user;
    const targetGender = currentUser?.gender === 'Female' ? 'Male' : 'Female';
    const allSeedUsers = Object.values(SEED_USERS);
    const candidate =
      allSeedUsers.find((u) => u.gender === targetGender && u.id !== currentUser?.id) ||
      allSeedUsers[1] ||
      allSeedUsers[0];

    const partner: SpeedChatPartner = {
      id: candidate.id,
      pseudonym: `Dining Companion #${Math.floor(200 + Math.random() * 800)}`,
      gender: candidate.gender || 'Companion',
      age: candidate.age,
      vibeTags: candidate.vibeTags.slice(0, 3),
      compatibilityScore: 95,
      veiledAvatar: candidate.avatar,
      realUser: candidate,
    };

    setTimeout(() => {
      // Create veiled mystery chat room in useChatStore
      const roomId = `room-blind-rest-${Date.now()}`;

      // Add blind date room to chats
      useChatStore.setState((s) => ({
        rooms: [
          {
            id: roomId,
            type: 'blind_date',
            mode: 'blind_date',
            title: `Mystery Table @ ${selectedVenue.name}`,
            avatar:
              'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&auto=format&fit=crop&q=80',
            pinnedActivity: {
              title: `Mystery Date at ${selectedVenue.name}`,
              venue: selectedVenue.address,
              time: selectedSlot,
              mode: 'blind_date',
            },
            participants: [
              {
                id: currentUser?.id || 'usr-current',
                name: currentUser?.name || 'You',
                username: currentUser?.username || 'you',
                avatar: currentUser?.avatar || '',
              },
              {
                id: partner.realUser.id,
                name: partner.pseudonym,
                username: 'mystery_match',
                avatar:
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=20',
              },
            ],
            unreadCount: 1,
            lastMessage: {
              text: `🍽️ Table reserved for 2 at ${selectedVenue.name} (${selectedSlot})! Chat is open.`,
              senderName: 'DT Concierge',
              timestamp: 'Just now',
            },
            blindDateState: {
              isVeiled: true,
              revealedUsers: [],
              matchScore: partner.compatibilityScore,
              mutualVibes: [selectedVenue.tags[0], partner.vibeTags[0], 'Specialty Dining'],
            },
          },
          ...s.rooms,
        ],
        messages: {
          ...s.messages,
          [roomId]: [
            {
              id: `msg-concierge-1`,
              senderId: 'sys-dt',
              senderName: 'DT Concierge',
              senderUsername: '@dt_concierge',
              senderAvatar:
                'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
              text: `🥂 Congratulations! Both of you selected ${selectedVenue.name} for ${selectedSlot}. Your identities remain veiled until you both arrive or tap "Unveil Identity". Have an amazing night!`,
              timestamp: 'Just now',
            },
          ],
        },
      }));

      set({
        restaurantMatchStatus: 'confirmed',
        restaurantMysteryPartner: partner,
      });
    }, 1800);
  },

  resetRestaurantMatch: () => {
    set({
      selectedVenue: null,
      selectedSlot: null,
      restaurantMatchStatus: 'idle',
      restaurantMysteryPartner: null,
    });
  },
}));
