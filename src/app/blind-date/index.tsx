import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radii } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';

export default function BlindDateHubScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color="#CBD5E1" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerSubtitle}>MYSTERY CHEMISTRY</Text>
          <Text style={styles.headerTitle}>Blind Dating Arena</Text>
        </View>

        <View style={styles.shieldBadge}>
          <Ionicons name="shield-checkmark" size={14} color="#10B981" />
          <Text style={styles.shieldBadgeText}>18+ Verified</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero Tagline */}
        <View style={styles.heroBox}>
          <Text style={styles.heroPre}>NO PROFILE BIAS • PERSONALITY FIRST</Text>
          <Text style={styles.heroHeadline}>
            Real chemistry starts with great conversation and shared taste.
          </Text>
          <Text style={styles.heroDesc}>
            Choose between offline dining serendipity or instant 2-minute rapid-fire conversations.
          </Text>

          {/* Live indicator ticker */}
          <View style={styles.tickerRow}>
            <View style={styles.pulseDot} />
            <Text style={styles.tickerText}>
              142 active speed chatters nearby • 28 restaurant pairs tonight
            </Text>
          </View>
        </View>

        {/* EXPERIENCE 1: Same Restaurant Match */}
        <View style={styles.experienceCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.badgeOffline}>
              <Text style={styles.badgeOfflineText}>EXPERIENCE 1 • OFFLINE HANGOUT</Text>
            </View>
            <PremiumEmoji name="custom_restaurant" size={38} glowing glowColor="#A855F7" />
          </View>

          <Text style={styles.expTitle}>Same-Place Restaurant Blind Date</Text>
          <Text style={styles.expDesc}>
            Pick a spot you actually want to visit — whether it is handmade pasta, rooftop mezcal, or omakase. We pair you with an opposite-gender companion who chose the exact same venue and time slot.
          </Text>

          {/* Bullet highlights */}
          <View style={styles.bulletsContainer}>
            <View style={styles.bulletRow}>
              <Ionicons name="lock-closed" size={15} color="#A855F7" style={styles.bulletIcon} />
              <Text style={styles.bulletText}>Photos remain veiled until you both arrive or mutually unveil</Text>
            </View>
            <View style={styles.bulletRow}>
              <Ionicons name="restaurant" size={15} color="#A855F7" style={styles.bulletIcon} />
              <Text style={styles.bulletText}>Curated dining hotspots with table reservation concierge</Text>
            </View>
            <View style={styles.bulletRow}>
              <Ionicons name="sparkles" size={15} color="#A855F7" style={styles.bulletIcon} />
              <Text style={styles.bulletText}>Pre-arranged icebreaker envelope waiting at your table</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.actionBtnRestaurant}
            onPress={() => router.push('/blind-date/restaurant' as any)}
            activeOpacity={0.85}
          >
            <Text style={styles.actionBtnText}>Pick a Restaurant & Get Matched</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>

        {/* EXPERIENCE 2: 2-Minute Speed Chat */}
        <View style={[styles.experienceCard, styles.speedChatCard]}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.badgeSpeed}>
              <Text style={styles.badgeSpeedText}>EXPERIENCE 2 • 120s RAPID-FIRE</Text>
            </View>
            <PremiumEmoji name="lightning" size={34} glowing glowColor="#FF2E63" />
          </View>

          <Text style={styles.expTitle}>2-Minute Rapid-Fire Speed Chat</Text>
          <Text style={styles.expDesc}>
            Anonymous 2-minute conversation with rotating icebreaker questions. No photos, no biographies. Pure spontaneity and banter.
          </Text>

          {/* Decision Rules Card */}
          <View style={styles.rulesCard}>
            <Text style={styles.rulesHeader}>HOW THE 2-MINUTE DECISION WORKS:</Text>
            <View style={styles.ruleItem}>
              <PremiumEmoji name="check" size={20} containerStyle={{ marginRight: 8, marginTop: 2 }} />
              <Text style={styles.ruleText}>
                <Text style={{ fontWeight: '800', color: '#10B981' }}>Both choose Yes:</Text> Identities unveil! Added to your Direct Messages to keep chatting.
              </Text>
            </View>
            <View style={styles.ruleItem}>
              <PremiumEmoji name="cross" size={20} containerStyle={{ marginRight: 8, marginTop: 2 }} />
              <Text style={styles.ruleText}>
                <Text style={{ fontWeight: '800', color: '#E2E8F0' }}>Either chooses No:</Text> Chat ends privately with zero embarrassment. Immediately rematch with someone new.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.actionBtnSpeedChat}
            onPress={() => router.push('/blind-date/speed-chat' as any)}
            activeOpacity={0.85}
          >
            <PremiumEmoji name="lightning" size={18} style={{ marginRight: 6 }} />
            <Text style={styles.actionBtnText}>Start 2-Minute Speed Chat</Text>
          </TouchableOpacity>
        </View>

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
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: '#141726',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerSubtitle: {
    color: '#A855F7',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  shieldBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  shieldBadgeText: {
    color: '#6EE7B7',
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 4,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  heroBox: {
    marginBottom: Spacing.xl,
  },
  heroPre: {
    color: '#A855F7',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  heroHeadline: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 30,
    marginBottom: 8,
  },
  heroDesc: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  tickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131627',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 8,
  },
  tickerText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '600',
    flex: 1,
  },
  experienceCard: {
    backgroundColor: '#111422',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
    marginBottom: Spacing.xl,
  },
  speedChatCard: {
    backgroundColor: '#16132B',
    borderColor: 'rgba(236, 72, 153, 0.4)',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  badgeOffline: {
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.4)',
  },
  badgeOfflineText: {
    color: '#C084FC',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  badgeSpeed: {
    backgroundColor: 'rgba(236, 72, 153, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(236, 72, 153, 0.4)',
  },
  badgeSpeedText: {
    color: '#F472B6',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  emojiDecor: {
    fontSize: 26,
  },
  expTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 8,
  },
  expDesc: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: Spacing.md,
  },
  bulletsContainer: {
    gap: 8,
    marginBottom: Spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 12,
    borderRadius: Radii.md,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulletIcon: {
    marginRight: 8,
  },
  bulletText: {
    color: '#CBD5E1',
    fontSize: 12,
    flex: 1,
    lineHeight: 17,
  },
  actionBtnRestaurant: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#9333EA',
    paddingVertical: 14,
    borderRadius: Radii.full,
    shadowColor: '#9333EA',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 3,
  },
  actionBtnSpeedChat: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EC4899',
    paddingVertical: 14,
    borderRadius: Radii.full,
    shadowColor: '#EC4899',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 3,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  rulesCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 12,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: Spacing.lg,
    gap: 8,
  },
  rulesHeader: {
    color: '#F472B6',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  ruleIcon: {
    fontSize: 12,
    marginRight: 8,
    marginTop: 2,
  },
  ruleText: {
    color: '#94A3B8',
    fontSize: 12,
    lineHeight: 18,
    flex: 1,
  },
});
