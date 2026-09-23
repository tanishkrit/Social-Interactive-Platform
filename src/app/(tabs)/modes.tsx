import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, ActivityModeKey } from '../../theme/colors';
import { Spacing, Radii } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';

const { width } = Dimensions.get('window');
const GRID_GAP = 12;
const CARD_WIDTH = (width - Spacing.lg * 2 - GRID_GAP) / 2;

interface ModeCardItem {
  key: ActivityModeKey;
  title: string;
  tagline: string;
  emoji: string;
  iconName: keyof typeof Ionicons.glyphMap;
  color: string;
  glow: string;
  badge?: string;
  activeCount: string;
}

const MODES_DATA: ModeCardItem[] = [
  {
    key: 'clubbing',
    title: 'Clubbing Partner',
    tagline: 'Raves, VIP tables, festivals & nightlife',
    emoji: 'custom_clubbing',
    iconName: 'sparkles',
    color: '#FF5E36',
    glow: 'rgba(255, 94, 54, 0.25)',
    activeCount: '18 raves tonight',
  },
  {
    key: 'sports',
    title: 'Sports Partner',
    tagline: 'Padel, gym sessions, runs & matches',
    emoji: 'custom_sports',
    iconName: 'trophy',
    color: '#FFD600',
    glow: 'rgba(255, 214, 0, 0.25)',
    activeCount: '24 games active',
  },
  {
    key: 'dating',
    title: 'Dating Partner',
    tagline: 'Swipe, match & intro notes',
    emoji: 'custom_dating',
    iconName: 'heart',
    color: '#FF2E63',
    glow: 'rgba(255, 46, 99, 0.25)',
    badge: 'SWIPE ❤️',
    activeCount: '36 dates planned',
  },
  {
    key: 'blind_date',
    title: 'Blind Date',
    tagline: 'Restaurant match & 2-min speed chat',
    emoji: 'custom_blind_date',
    iconName: 'eye-off',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.35)',
    badge: '2 MODES 🔥',
    activeCount: '142 in queue',
  },
  {
    key: 'travel',
    title: 'Travel Companion',
    tagline: 'Weekend trips, roadtrips & wanderlust',
    emoji: 'custom_travel',
    iconName: 'airplane',
    color: '#00D2FC',
    glow: 'rgba(0, 210, 252, 0.25)',
    activeCount: '9 road trips',
  },
  {
    key: 'gaming',
    title: 'Gaming Buddy',
    tagline: 'Co-op, LAN, ranked raids & tournaments',
    emoji: 'custom_gaming',
    iconName: 'game-controller',
    color: '#00F59B',
    glow: 'rgba(0, 245, 155, 0.25)',
    badge: '50+ GAMES 🎮',
    activeCount: '54 games • 38 squads',
  },
];

export default function ModesScreen() {
  const router = useRouter();

  const handleSelectMode = (item: ModeCardItem) => {
    if (item.key === 'blind_date') {
      router.push('/blind-date' as any);
    } else if (item.key === 'dating') {
      router.push('/dating' as any);
    } else if (item.key === 'gaming') {
      router.push('/gaming' as any);
    } else {
      router.push({
        pathname: '/',
        params: { mode: item.key },
      } as any);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <View style={styles.badgeRow}>
            <View style={styles.pulsingDot} />
            <Text style={styles.headerSubtitle}>COMPANION ARCHETYPES</Text>
          </View>
          <Text style={styles.headerTitle}>Select Your Mode</Text>
        </View>

        <TouchableOpacity
          style={styles.mysteryHubBtn}
          onPress={() => router.push('/blind-date' as any)}
          activeOpacity={0.8}
        >
          <PremiumEmoji name="custom_blind_date" size={18} style={{ marginRight: 6 }} />
          <Text style={styles.mysteryHubBtnText}>Blind Date Hub</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Intro Banner */}
        <Text style={styles.introText}>
          Never do things alone. Connect with companions who share your exact momentum for real-life activities.
        </Text>

        {/* 2x3 Grid */}
        <View style={styles.gridContainer}>
          {MODES_DATA.map((item) => {
            const isBlindDate = item.key === 'blind_date';

            return (
              <TouchableOpacity
                key={item.key}
                style={[
                  styles.card,
                  {
                    borderColor: isBlindDate ? 'rgba(168, 85, 247, 0.5)' : 'rgba(255, 255, 255, 0.08)',
                    backgroundColor: isBlindDate ? 'rgba(168, 85, 247, 0.08)' : '#121524',
                  },
                ]}
                onPress={() => handleSelectMode(item)}
                activeOpacity={0.85}
              >
                {/* Glow accent */}
                <View
                  style={[
                    styles.cardGlowPill,
                    { backgroundColor: item.glow },
                  ]}
                />

                {/* Card Top Row */}
                <View style={styles.cardTopRow}>
                  <View
                    style={[
                      styles.iconCircle,
                      { backgroundColor: `${item.color}15`, borderColor: `${item.color}45` },
                    ]}
                  >
                    <PremiumEmoji name={item.emoji} size={42} glowing glowColor={item.color} />
                  </View>

                  {item.badge ? (
                    <View style={[styles.specialBadge, { backgroundColor: item.color }]}>
                      <Text style={styles.specialBadgeText}>{item.badge}</Text>
                    </View>
                  ) : (
                    <View style={styles.arrowIcon}>
                      <Ionicons name="arrow-forward" size={14} color="#64748B" />
                    </View>
                  )}
                </View>

                {/* Card Content */}
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardTagline} numberOfLines={2}>
                  {item.tagline}
                </Text>

                {/* Card Bottom status */}
                <View style={styles.cardBottomRow}>
                  <View style={[styles.statusDot, { backgroundColor: item.color }]} />
                  <Text style={[styles.statusText, { color: item.color }]}>
                    {item.activeCount}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Featured Blind Dating Arena Banner */}
        <TouchableOpacity
          style={styles.featuredBlindDateBanner}
          onPress={() => router.push('/blind-date' as any)}
          activeOpacity={0.9}
        >
          <View style={styles.bannerLeftGlow} />
          
          <View style={styles.bannerHeaderRow}>
            <View style={styles.bannerTag}>
              <Ionicons name="eye-off" size={14} color="#A855F7" style={{ marginRight: 4 }} />
              <Text style={styles.bannerTagText}>FEATURED EXPERIENCE</Text>
            </View>
            <View style={styles.onlineBadge}>
              <View style={styles.greenDot} />
              <Text style={styles.onlineBadgeText}>Instant Pairing</Text>
            </View>
          </View>

          <Text style={styles.bannerTitle}>Blind Dating Chemistry Hub</Text>
          <Text style={styles.bannerDesc}>
            Personality & conversation first. Experience the excitement of mystery connections with 2 brand new modes:
          </Text>

          {/* 2 Modes Quick Preview Row */}
          <View style={styles.previewDualModesRow}>
            <View style={styles.miniModePreview}>
              <PremiumEmoji name="custom_restaurant" size={30} />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.miniModeTitle}>Same Restaurant Match</Text>
                <Text style={styles.miniModeSub}>Veiled table date at top spots</Text>
              </View>
            </View>

            <View style={styles.miniModePreview}>
              <PremiumEmoji name="lightning" size={26} />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.miniModeTitle}>2-Min Speed Chat</Text>
                <Text style={styles.miniModeSub}>Rapid icebreakers & Yes/No</Text>
              </View>
            </View>
          </View>

          <View style={styles.bannerActionBtn}>
            <Text style={styles.bannerActionBtnText}>Enter Blind Dating Arena</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" style={{ marginLeft: 6 }} />
          </View>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 56 : 48,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6366F1',
    marginRight: 6,
  },
  headerSubtitle: {
    color: '#6366F1',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
  },
  mysteryHubBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
  },
  mysteryHubBtnText: {
    color: '#C084FC',
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 4,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  introText: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: Spacing.lg,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
    marginBottom: Spacing.xl,
  },
  card: {
    width: CARD_WIDTH,
    minHeight: 165,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  cardGlowPill: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  emojiText: {
    fontSize: 20,
  },
  specialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#A855F7',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  specialBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },
  arrowIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  cardTagline: {
    color: '#94A3B8',
    fontSize: 11,
    lineHeight: 15,
    marginBottom: 10,
    flex: 1,
  },
  cardBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  featuredBlindDateBanner: {
    backgroundColor: '#161329',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
    position: 'relative',
    overflow: 'hidden',
  },
  bannerLeftGlow: {
    position: 'absolute',
    left: -40,
    top: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
  },
  bannerHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  bannerTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerTagText: {
    color: '#C084FC',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 5,
  },
  onlineBadgeText: {
    color: '#6EE7B7',
    fontSize: 10,
    fontWeight: '700',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  bannerDesc: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  previewDualModesRow: {
    gap: 8,
    marginBottom: Spacing.lg,
  },
  miniModePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 10,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  miniModeEmoji: {
    fontSize: 22,
    marginRight: 10,
  },
  miniModeTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  miniModeSub: {
    color: '#94A3B8',
    fontSize: 11,
  },
  bannerActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#A855F7',
    paddingVertical: 14,
    borderRadius: Radii.full,
    shadowColor: '#A855F7',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 3,
  },
  bannerActionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
