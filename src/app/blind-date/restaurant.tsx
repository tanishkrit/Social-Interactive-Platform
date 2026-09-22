import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  useBlindDateStore,
  CURATED_RESTAURANTS,
  RestaurantVenue,
} from '../../store/useBlindDateStore';
import { useAuthStore } from '../../store/useAuthStore';
import { Spacing, Radii } from '../../theme';
import PremiumEmoji from '../../components/PremiumEmoji';

export default function RestaurantBlindDateScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);

  const [selectedVenue, setSelectedVenue] = useState<RestaurantVenue>(CURATED_RESTAURANTS[0]);
  const [selectedSlot, setSelectedSlot] = useState<string>(CURATED_RESTAURANTS[0].availableSlots[0]);

  const selectVenueAndSlot = useBlindDateStore((s) => s.selectVenueAndSlot);
  const confirmRestaurantMysteryMatch = useBlindDateStore((s) => s.confirmRestaurantMysteryMatch);
  const restaurantMatchStatus = useBlindDateStore((s) => s.restaurantMatchStatus);
  const restaurantMysteryPartner = useBlindDateStore((s) => s.restaurantMysteryPartner);
  const resetRestaurantMatch = useBlindDateStore((s) => s.resetRestaurantMatch);

  const handleVenueSelect = (venue: RestaurantVenue) => {
    setSelectedVenue(venue);
    setSelectedSlot(venue.availableSlots[0]);
  };

  const handleStartPairing = () => {
    selectVenueAndSlot(selectedVenue, selectedSlot);
    confirmRestaurantMysteryMatch();
  };

  const handleOpenVeiledChat = () => {
    resetRestaurantMatch();
    router.replace('/(tabs)/connections' as any);
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            resetRestaurantMatch();
            router.back();
          }}
          style={styles.backBtn}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color="#CBD5E1" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerSubtitle}>EXPERIENCE 1</Text>
          <Text style={styles.headerTitle}>Same-Place Mystery Dining</Text>
        </View>

        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Intro Card */}
        <View style={styles.infoBanner}>
          <Ionicons name="sparkles" size={18} color="#A855F7" style={{ marginRight: 8, marginTop: 2 }} />
          <Text style={styles.infoBannerText}>
            Select a spot you want to experience. We match you with an opposite-gender member who picked the exact same venue.
          </Text>
        </View>

        {/* STEP 1: Select Venue */}
        <Text style={styles.sectionTitle}>1. Choose Your Destination</Text>
        <View style={styles.venueList}>
          {CURATED_RESTAURANTS.map((venue) => {
            const isSelected = selectedVenue.id === venue.id;

            return (
              <TouchableOpacity
                key={venue.id}
                style={[
                  styles.venueCard,
                  isSelected && styles.venueCardSelected,
                ]}
                onPress={() => handleVenueSelect(venue)}
                activeOpacity={0.88}
              >
                <Image source={{ uri: venue.image }} style={styles.venueImage} />
                
                {/* Floating Price & Rating */}
                <View style={styles.floatingBadges}>
                  <View style={styles.pricePill}>
                    <Text style={styles.priceText}>{venue.price}</Text>
                  </View>
                  <View style={styles.ratingPill}>
                    <Ionicons name="star" size={12} color="#F59E0B" />
                    <Text style={styles.ratingText}>{venue.rating.toFixed(2)}</Text>
                  </View>
                </View>

                {/* Details */}
                <View style={styles.venueBody}>
                  <View style={styles.venueTitleRow}>
                    <Text style={styles.venueName}>{venue.name}</Text>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={20} color="#A855F7" />
                    )}
                  </View>

                  <Text style={styles.venueCuisine}>{venue.cuisine}</Text>

                  <View style={styles.venueLocationRow}>
                    <Ionicons name="location-outline" size={13} color="#94A3B8" />
                    <Text style={styles.venueLocationText}>{venue.neighborhood} • {venue.address}</Text>
                  </View>

                  {/* Signature */}
                  <View style={styles.signatureRow}>
                    <Text style={styles.signatureLabel}>Signature:</Text>
                    <Text style={styles.signatureText}>{venue.signatureItem}</Text>
                  </View>

                  {/* Tags */}
                  <View style={styles.tagsRow}>
                    {venue.tags.map((t) => (
                      <View key={t} style={styles.venueTagPill}>
                        <Text style={styles.venueTagText}>{t}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* STEP 2: Select Time Slot */}
        <Text style={styles.sectionTitle}>2. Select Target Time Slot</Text>
        <View style={styles.slotRow}>
          {selectedVenue.availableSlots.map((slot) => {
            const isSlotSelected = selectedSlot === slot;

            return (
              <TouchableOpacity
                key={slot}
                style={[
                  styles.slotPill,
                  isSlotSelected && styles.slotPillSelected,
                ]}
                onPress={() => setSelectedSlot(slot)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isSlotSelected ? 'radio-button-on' : 'radio-button-off'}
                  size={14}
                  color={isSlotSelected ? '#A855F7' : '#64748B'}
                  style={{ marginRight: 6 }}
                />
                <Text
                  style={[
                    styles.slotPillText,
                    isSlotSelected && styles.slotPillTextSelected,
                  ]}
                >
                  {slot}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* STEP 3: Match Pairing Status or CTA */}
        {restaurantMatchStatus === 'idle' && (
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={handleStartPairing}
            activeOpacity={0.85}
          >
            <Ionicons name="restaurant" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.ctaButtonText}>
              Find Companion for {selectedVenue.name}
            </Text>
          </TouchableOpacity>
        )}

        {restaurantMatchStatus === 'pairing' && (
          <View style={styles.pairingContainer}>
            <ActivityIndicator size="large" color="#A855F7" />
            <Text style={styles.pairingTitle}>Scanning Same-Place Queue...</Text>
            <Text style={styles.pairingSub}>
              Checking members interested in {selectedVenue.name} ({selectedSlot}).
            </Text>
          </View>
        )}

        {restaurantMatchStatus === 'confirmed' && restaurantMysteryPartner && (
          <View style={styles.confirmedMatchCard}>
            <View style={styles.confirmedHeaderRow}>
              <View style={styles.confirmedBadge}>
                <PremiumEmoji name="check" size={14} style={{ marginRight: 5 }} />
                <Text style={styles.confirmedBadgeText}>MYSTERY TABLE RESERVED</Text>
              </View>
              <Text style={styles.matchScoreText}>{restaurantMysteryPartner.compatibilityScore}% Chemistry Fit</Text>
            </View>

            <View style={styles.partnerPreviewRow}>
              <View style={styles.veiledAvatarContainer}>
                <Image
                  source={{ uri: restaurantMysteryPartner.veiledAvatar }}
                  style={styles.veiledAvatar}
                  blurRadius={18}
                />
                <View style={styles.veilLockBadge}>
                  <Ionicons name="lock-closed" size={14} color="#A855F7" />
                </View>
              </View>

              <View style={styles.partnerInfo}>
                <Text style={styles.partnerName}>{restaurantMysteryPartner.pseudonym}</Text>
                <Text style={styles.partnerMeta}>
                  {restaurantMysteryPartner.gender} • {restaurantMysteryPartner.age} yrs • Verified
                </Text>
                <View style={styles.partnerVibesRow}>
                  {restaurantMysteryPartner.vibeTags.map((v) => (
                    <View key={v} style={styles.partnerVibePill}>
                      <Text style={styles.partnerVibeText}>{v}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.reservationSummary}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                <PremiumEmoji name="custom_restaurant" size={20} style={{ marginRight: 6 }} />
                <Text style={styles.resVenueTitle}>{selectedVenue.name}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                <PremiumEmoji name="glasses" size={16} style={{ marginRight: 6 }} />
                <Text style={styles.resSlotText}>{selectedSlot} • Table for 2 Reserved</Text>
              </View>
              <Text style={styles.resRuleText}>
                Photos stay veiled until you both arrive or tap "Unveil Identity" in chat.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.openChatBtn}
              onPress={handleOpenVeiledChat}
              activeOpacity={0.85}
            >
              <Ionicons name="chatbubbles" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.openChatBtnText}>Open Mystery Date Chat Room</Text>
            </TouchableOpacity>
          </View>
        )}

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
    letterSpacing: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(168, 85, 247, 0.12)',
    padding: 12,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
    marginBottom: Spacing.lg,
  },
  infoBannerText: {
    color: '#E2E8F0',
    fontSize: 12,
    lineHeight: 18,
    flex: 1,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: Spacing.md,
  },
  venueList: {
    gap: 14,
    marginBottom: Spacing.xl,
  },
  venueCard: {
    backgroundColor: '#121524',
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  venueCardSelected: {
    borderColor: '#A855F7',
    backgroundColor: 'rgba(168, 85, 247, 0.08)',
  },
  venueImage: {
    width: '100%',
    height: 150,
  },
  floatingBadges: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    gap: 6,
  },
  pricePill: {
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  priceText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
    gap: 4,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  venueBody: {
    padding: Spacing.md,
  },
  venueTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  venueName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },
  venueCuisine: {
    color: '#C084FC',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  venueLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  venueLocationText: {
    color: '#94A3B8',
    fontSize: 11,
  },
  signatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    padding: 8,
    borderRadius: Radii.sm,
    marginBottom: 10,
  },
  signatureLabel: {
    color: '#F472B6',
    fontSize: 11,
    fontWeight: '700',
    marginRight: 6,
  },
  signatureText: {
    color: '#E2E8F0',
    fontSize: 11,
    flex: 1,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  venueTagPill: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  venueTagText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '600',
  },
  slotRow: {
    gap: 8,
    marginBottom: Spacing.xl,
  },
  slotPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121524',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  slotPillSelected: {
    borderColor: '#A855F7',
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
  },
  slotPillText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
  slotPillTextSelected: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#9333EA',
    paddingVertical: 16,
    borderRadius: Radii.full,
    shadowColor: '#9333EA',
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 4,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  pairingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#16132B',
    padding: Spacing.xl,
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  pairingTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 12,
    marginBottom: 4,
  },
  pairingSub: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'center',
  },
  confirmedMatchCard: {
    backgroundColor: '#16132B',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  confirmedHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  confirmedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    gap: 4,
  },
  confirmedBadgeText: {
    color: '#6EE7B7',
    fontSize: 10,
    fontWeight: '800',
  },
  matchScoreText: {
    color: '#A855F7',
    fontSize: 12,
    fontWeight: '800',
  },
  partnerPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: Spacing.md,
  },
  veiledAvatarContainer: {
    width: 64,
    height: 64,
    borderRadius: Radii.full,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 2,
    borderColor: '#A855F7',
  },
  veiledAvatar: {
    width: '100%',
    height: '100%',
  },
  veilLockBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  partnerInfo: {
    flex: 1,
  },
  partnerName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  partnerMeta: {
    color: '#94A3B8',
    fontSize: 11,
    marginBottom: 6,
  },
  partnerVibesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  partnerVibePill: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radii.full,
  },
  partnerVibeText: {
    color: '#CBD5E1',
    fontSize: 10,
    fontWeight: '600',
  },
  reservationSummary: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 12,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: Spacing.md,
    gap: 4,
  },
  resVenueTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  resSlotText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '700',
  },
  resRuleText: {
    color: '#94A3B8',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 2,
  },
  openChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: Radii.full,
    shadowColor: '#10B981',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 3,
  },
  openChatBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
