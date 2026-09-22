import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme/colors';
import { Spacing, Radii, Shadows } from '../../theme';
import { SEED_USERS } from '../../data/seedUsers';

const HOTSPOTS = [
  {
    id: 'hs-1',
    name: 'Subterranean Arts Loft',
    zone: 'Arts Warehouse District',
    vibe: 'Techno & Raves',
    activeHangouts: 3,
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
    color: '#FF5E36',
  },
  {
    id: 'hs-2',
    name: 'Waterfront Padel Pavilion',
    zone: 'Bayside Marina Pier 7',
    vibe: 'Intermediate Rallies',
    activeHangouts: 2,
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&auto=format&fit=crop&q=80',
    color: '#FFD600',
  },
  {
    id: 'hs-3',
    name: 'Bar Terra Courtyard',
    zone: 'Old Town Cobblestone Lane',
    vibe: 'Natural Wine & Dates',
    activeHangouts: 4,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80',
    color: '#FF2E63',
  },
  {
    id: 'hs-4',
    name: 'The Vault Speakeasy',
    zone: 'Hidden Clock Shop Basement',
    vibe: 'Blind Date Cocktails',
    activeHangouts: 2,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=80',
    color: '#A855F7',
  },
];

const INTENTIONS = [
  { icon: 'moon', title: 'Late Night Nightlife', mode: 'clubbing', count: '12 people out' },
  { icon: 'fitness', title: 'Cardio & Racket Sports', mode: 'sports', count: '8 active courts' },
  { icon: 'wine', title: 'Wine & Low-Key Dates', mode: 'dating', count: '6 open invites' },
  { icon: 'compass', title: 'Day Trips & Hikes', mode: 'travel', count: '4 carpools' },
];

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Activity Radar</Text>
          <Text style={styles.subtitle}>Hotspots and live social momentum in your city</Text>
        </View>
        <View style={styles.livePulseBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Radar Map Simulator Card */}
        <View style={styles.radarCard}>
          <LinearGradient
            colors={['#171B2F', '#0D101C']}
            style={styles.radarGradient}
          >
            <View style={styles.radarCirclesContainer}>
              <View style={[styles.radarCircle, { width: 220, height: 220 }]} />
              <View style={[styles.radarCircle, { width: 150, height: 150 }]} />
              <View style={[styles.radarCircle, { width: 80, height: 80 }]} />

              {/* Pin dots */}
              <View style={[styles.radarPin, { top: '35%', left: '30%', backgroundColor: '#FF5E36' }]}>
                <Ionicons name="sparkles" size={10} color="#FFF" />
              </View>
              <View style={[styles.radarPin, { top: '55%', left: '65%', backgroundColor: '#FFD600' }]}>
                <Ionicons name="trophy" size={10} color="#000" />
              </View>
              <View style={[styles.radarPin, { top: '25%', left: '70%', backgroundColor: '#A855F7' }]}>
                <Ionicons name="eye-off" size={10} color="#FFF" />
              </View>
              <View style={[styles.radarPin, { top: '68%', left: '35%', backgroundColor: '#FF2E63' }]}>
                <Ionicons name="heart" size={10} color="#FFF" />
              </View>
            </View>

            <View style={styles.radarOverlayInfo}>
              <Text style={styles.radarTitle}>Downtown Metro Radar</Text>
              <Text style={styles.radarSubtitle}>
                34 active users looking for companions in 25 km
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* Companions On Radar (Click to View Public Profile) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>Companions On Radar</Text>
          <Text style={styles.sectionHeaderSub}>Tap to view profile & vibe</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.companionsScroll}
        >
          {Object.values(SEED_USERS).map((user) => (
            <TouchableOpacity
              key={user.id}
              style={styles.companionCard}
              activeOpacity={0.88}
              onPress={() => router.push(`/user/${user.username || user.id}` as any)}
            >
              <Image source={{ uri: user.avatar }} style={styles.companionAvatar} />
              <LinearGradient
                colors={['transparent', 'rgba(7, 8, 12, 0.95)']}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.companionLiveDot}>
                <View style={styles.greenPulse} />
              </View>
              <View style={styles.companionInfo}>
                <View style={styles.companionNameRow}>
                  <Text style={styles.companionName} numberOfLines={1}>
                    {user.name}
                  </Text>
                  <Text style={styles.companionAge}>, {user.age}</Text>
                </View>
                <Text style={styles.companionHandle}>@{user.username}</Text>
                {user.goingOutVibes ? (
                  <View style={styles.companionVibeBadge}>
                    <Text style={styles.companionVibeText} numberOfLines={1}>
                      ⚡ {user.goingOutVibes.energyLevel.split('&')[0].trim()}
                    </Text>
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Hotspots Carousel */}
        <Text style={styles.sectionHeader}>Trending Hotspot Venues</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hotspotsScroll}>
          {HOTSPOTS.map((spot) => (
            <TouchableOpacity
              key={spot.id}
              style={styles.hotspotCard}
              activeOpacity={0.88}
              onPress={() => router.push('/' as any)}
            >
              <Image source={{ uri: spot.image }} style={styles.hotspotImage} />
              <LinearGradient
                colors={['transparent', 'rgba(7, 8, 12, 0.95)']}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.hotspotContent}>
                <View style={[styles.hotspotBadge, { backgroundColor: `${spot.color}33`, borderColor: spot.color }]}>
                  <Text style={[styles.hotspotBadgeText, { color: spot.color }]}>{spot.vibe}</Text>
                </View>
                <Text style={styles.hotspotName} numberOfLines={1}>{spot.name}</Text>
                <Text style={styles.hotspotZone}>{spot.zone}</Text>
                <Text style={styles.hotspotActiveCount}>⚡ {spot.activeHangouts} squads meeting here</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Intentions Cluster */}
        <Text style={styles.sectionHeader}>Browse By Intention</Text>
        <View style={styles.intentionsList}>
          {INTENTIONS.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.intentionCard}
              onPress={() => router.push('/' as any)}
              activeOpacity={0.8}
            >
              <View style={styles.intentionIconWrapper}>
                <Ionicons name={item.icon as any} size={20} color="#6366F1" />
              </View>
              <View style={styles.intentionTextCol}>
                <Text style={styles.intentionTitle}>{item.title}</Text>
                <Text style={styles.intentionCount}>{item.count}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#64748B" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#07080C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  livePulseBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 4,
  },
  liveText: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '800',
  },
  scroll: {
    flex: 1,
  },
  radarCard: {
    margin: Spacing.lg,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.25)',
    ...Shadows.card,
  },
  radarGradient: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  radarCirclesContainer: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  radarCircle: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  radarPin: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#07080C',
  },
  radarOverlayInfo: {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    backgroundColor: 'rgba(7, 8, 12, 0.75)',
    padding: 10,
    borderRadius: Radii.md,
  },
  radarTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  radarSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },
  sectionHeader: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  hotspotsScroll: {
    paddingHorizontal: Spacing.lg,
    gap: 12,
    marginBottom: Spacing.xl,
  },
  hotspotCard: {
    width: 220,
    height: 240,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    backgroundColor: '#141724',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  hotspotImage: {
    width: '100%',
    height: '100%',
  },
  hotspotContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
  },
  hotspotBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
    borderWidth: 1,
    marginBottom: 6,
  },
  hotspotBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  hotspotName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 2,
  },
  hotspotZone: {
    color: '#94A3B8',
    fontSize: 11,
    marginBottom: 4,
  },
  hotspotActiveCount: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '600',
  },
  intentionsList: {
    paddingHorizontal: Spacing.lg,
    gap: 8,
  },
  intentionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141724',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  intentionIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: Radii.md,
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  intentionTextCol: {
    flex: 1,
  },
  intentionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  intentionCount: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sectionHeaderSub: {
    color: '#6366F1',
    fontSize: 11,
    fontWeight: '700',
  },
  companionsScroll: {
    paddingHorizontal: Spacing.lg,
    gap: 12,
  },
  companionCard: {
    width: 140,
    height: 190,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#141724',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  companionAvatar: {
    width: '100%',
    height: '100%',
  },
  companionLiveDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(16, 185, 129, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greenPulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  companionInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
  },
  companionNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companionName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  companionAge: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  companionHandle: {
    color: '#818CF8',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 1,
  },
  companionVibeBadge: {
    backgroundColor: 'rgba(255, 94, 54, 0.25)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  companionVibeText: {
    color: '#FF5E36',
    fontSize: 9,
    fontWeight: '700',
  },
});
