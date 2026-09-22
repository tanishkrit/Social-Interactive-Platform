export interface DatingPrompt {
  id: string;
  question: string;
  answer: string;
}

export interface DatingProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  age: number;
  city: string;
  distance: string;
  occupation: string;
  verified: boolean;
  bio: string;
  mbti: string; // e.g. "ENFP • The Campaigner" (Boo style)
  compatibilityScore: number; // e.g. 96
  datingIntentions: string; // e.g. "Long-term relationship", "Spontaneous chemistry & dates"
  photosWithCaptions: {
    id: string;
    url: string;
    caption: string;
  }[];
  prompts: DatingPrompt[]; // Hinge style prompts
  vibeTags: string[];
  energyLevel: string;
  weekendStyle: string;
  idealFirstDate: string;
}

export interface DatingLike {
  id: string;
  fromUser: DatingProfile;
  toUserId: string;
  comment?: string;
  targetItem?: {
    type: 'photo' | 'prompt';
    content: string;
    label?: string;
  };
  timestamp: string;
}

export interface DatingMatch {
  id: string;
  user: DatingProfile;
  matchedAt: string;
  initialComment?: string;
  isNew?: boolean;
}

export type SwipeDirection = 'left' | 'right' | 'super';
