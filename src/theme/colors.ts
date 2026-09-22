export type ActivityModeKey =
  | 'dating'
  | 'blind_date'
  | 'travel'
  | 'gaming'
  | 'clubbing'
  | 'sports';

export interface ModeConfig {
  key: ActivityModeKey;
  label: string;
  emoji: string;
  tagline: string;
  accent: string;
  gradient: [string, string];
  glow: string;
  badgeBg: string;
  iconName: string;
}

export const MODE_CONFIGS: Record<ActivityModeKey, ModeConfig> = {
  dating: {
    key: 'dating',
    label: 'Dating Partner',
    emoji: '❤️',
    tagline: 'Romance, dates & deep sparks',
    accent: '#FF2E63',
    gradient: ['#FF2E63', '#FF0055'],
    glow: 'rgba(255, 46, 99, 0.35)',
    badgeBg: 'rgba(255, 46, 99, 0.15)',
    iconName: 'heart',
  },
  blind_date: {
    key: 'blind_date',
    label: 'Blind Date',
    emoji: '👀',
    tagline: 'Mystery aura & personality first',
    accent: '#A855F7',
    gradient: ['#A855F7', '#7C3AED'],
    glow: 'rgba(168, 85, 247, 0.35)',
    badgeBg: 'rgba(168, 85, 247, 0.15)',
    iconName: 'eye',
  },
  travel: {
    key: 'travel',
    label: 'Travel Companion',
    emoji: '✈️',
    tagline: 'Getaways, roadtrips & treks',
    accent: '#00D2FF',
    gradient: ['#00D2FF', '#0284C7'],
    glow: 'rgba(0, 210, 255, 0.35)',
    badgeBg: 'rgba(0, 210, 255, 0.15)',
    iconName: 'paper-plane',
  },
  gaming: {
    key: 'gaming',
    label: 'Gaming Buddy',
    emoji: '🎮',
    tagline: 'Co-op quests, Discord & ranked runs',
    accent: '#00F59B',
    gradient: ['#00F59B', '#059669'],
    glow: 'rgba(0, 245, 155, 0.35)',
    badgeBg: 'rgba(0, 245, 155, 0.15)',
    iconName: 'gamepad',
  },
  clubbing: {
    key: 'clubbing',
    label: 'Clubbing Partner',
    emoji: '🎉',
    tagline: 'Raves, rooftop lounges & nightlife',
    accent: '#FF007F',
    gradient: ['#FF007F', '#C026D3'],
    glow: 'rgba(255, 0, 127, 0.35)',
    badgeBg: 'rgba(255, 0, 127, 0.15)',
    iconName: 'music',
  },
  sports: {
    key: 'sports',
    label: 'Sports Partner',
    emoji: '🏆',
    tagline: 'Tennis, gym spotters, cycling & games',
    accent: '#FF9500',
    gradient: ['#FF9500', '#EA580C'],
    glow: 'rgba(255, 149, 0, 0.35)',
    badgeBg: 'rgba(255, 149, 0, 0.15)',
    iconName: 'trophy',
  },
};

export const LuxuryDark = {
  background: '#07080C',
  backgroundAlt: '#0E1017',
  card: '#141724',
  cardElevated: '#1B2032',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  cardBorderGlow: 'rgba(255, 255, 255, 0.16)',
  cardGlass: 'rgba(20, 23, 36, 0.85)',
  
  text: '#FFFFFF',
  textSecondary: '#949EB2',
  textMuted: '#586174',
  
  primary: '#6366F1',
  primaryGradient: ['#6366F1', '#4F46E5'] as [string, string],
  accentGold: '#FFD700',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  
  tabBarBg: '#0B0D13',
  tabBarBorder: 'rgba(255, 255, 255, 0.06)',
};

export default {
  LuxuryDark,
  MODE_CONFIGS,
};
