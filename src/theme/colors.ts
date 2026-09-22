export const Colors = {
  // Base Obsidian & Deep Surfaces
  background: '#07080C',
  backgroundSecondary: '#0C0E17',
  card: '#141724',
  cardElevated: '#1B1F33',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  cardBorderActive: 'rgba(255, 255, 255, 0.22)',

  // Typography
  textPrimary: '#FFFFFF',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textTertiary: '#475569',

  // System & Accents
  accent: '#6366F1', // Indigo signature
  accentGlow: 'rgba(99, 102, 241, 0.35)',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  dangerGlow: 'rgba(239, 68, 68, 0.25)',

  // The 6 Signature Activity Modes
  modes: {
    dating: {
      id: 'dating',
      title: 'Dating Partner',
      icon: 'heart',
      emoji: 'custom_dating',
      primary: '#FF2E63',
      glow: 'rgba(255, 46, 99, 0.35)',
      soft: 'rgba(255, 46, 99, 0.12)',
      tagline: 'Authentic 1-on-1 dates & chemistry',
    },
    blind_date: {
      id: 'blind_date',
      title: 'Blind Date',
      icon: 'eye-off',
      emoji: 'custom_blind_date',
      primary: '#A855F7',
      glow: 'rgba(168, 85, 247, 0.35)',
      soft: 'rgba(168, 85, 247, 0.12)',
      tagline: 'Mystery match. Unveil when ready.',
    },
    travel: {
      id: 'travel',
      title: 'Travel Companion',
      icon: 'airplane',
      emoji: 'custom_travel',
      primary: '#00D2FC',
      glow: 'rgba(0, 210, 252, 0.35)',
      soft: 'rgba(0, 210, 252, 0.12)',
      tagline: 'Weekend trips, roadtrips & wanderlust',
    },
    gaming: {
      id: 'gaming',
      title: 'Gaming Buddy',
      icon: 'game-controller',
      emoji: 'custom_gaming',
      primary: '#00F59B',
      glow: 'rgba(0, 245, 155, 0.35)',
      soft: 'rgba(0, 245, 155, 0.12)',
      tagline: 'Co-op, LAN, ranked raids & tournaments',
    },
    clubbing: {
      id: 'clubbing',
      title: 'Clubbing Partner',
      icon: 'sparkles',
      emoji: 'custom_clubbing',
      primary: '#FF5E36',
      glow: 'rgba(255, 94, 54, 0.35)',
      soft: 'rgba(255, 94, 54, 0.12)',
      tagline: 'Raves, VIP tables, festivals & nightlife',
    },
    sports: {
      id: 'sports',
      title: 'Sports Partner',
      icon: 'trophy',
      emoji: 'custom_sports',
      primary: '#FFD600',
      glow: 'rgba(255, 214, 0, 0.35)',
      soft: 'rgba(255, 214, 0, 0.12)',
      tagline: 'Padel, gym spots, runs & pickup matches',
    },
  },
} as const;

export type ActivityModeKey = keyof typeof Colors.modes;
