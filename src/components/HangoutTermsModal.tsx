import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ActivityItem } from '../types/activity';
import { Colors } from '../theme/colors';
import { Radii, Spacing } from '../theme';
import PremiumEmoji from './PremiumEmoji';

interface HangoutTermsModalProps {
  visible: boolean;
  activity: ActivityItem;
  onClose: () => void;
  onConfirm: () => void;
}

export const HangoutTermsModal: React.FC<HangoutTermsModalProps> = ({
  visible,
  activity,
  onClose,
  onConfirm,
}) => {
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const modeConfig = Colors.modes[activity.mode] || Colors.modes.sports;

  const pricing = activity.pricing;
  const costDisplay = pricing?.amountPerPerson
    ? `${pricing.currency || '$'}${pricing.amountPerPerson} / person`
    : pricing?.type === 'Free'
    ? 'Free Hangout'
    : activity.costSplit;

  const handleConfirm = () => {
    onConfirm();
    setAgreedToTerms(false);
  };

  const handleClose = () => {
    onClose();
    setAgreedToTerms(false);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={styles.headerTextGroup}>
              <View style={styles.categoryBadge}>
                <Ionicons name="document-text" size={13} color="#6366F1" style={{ marginRight: 4 }} />
                <Text style={styles.categoryBadgeText}>TERMS & COMMITMENT</Text>
              </View>
              <Text style={styles.headerTitle}>Hangout Agreement</Text>
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
              <Ionicons name="close" size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.bodyScroll} showsVerticalScrollIndicator={false}>
            {/* Hangout Snapshot Card */}
            <View style={styles.hangoutSnapshot}>
              <View style={styles.snapshotTop}>
                <View
                  style={[
                    styles.modeTag,
                    { backgroundColor: modeConfig.soft, borderColor: modeConfig.primary },
                  ]}
                >
                  <PremiumEmoji name={modeConfig.emoji} size={13} style={{ marginRight: 4 }} />
                  <Text style={[styles.modeTagText, { color: modeConfig.primary }]}>
                    {modeConfig.title}
                  </Text>
                </View>
                <Text style={styles.timeTag}>
                  <Ionicons name="time-outline" size={12} color="#94A3B8" /> {activity.dateTime}
                </Text>
              </View>
              <Text style={styles.snapshotTitle} numberOfLines={2}>
                {activity.title}
              </Text>
              <View style={styles.snapshotVenueRow}>
                <Ionicons name="location-sharp" size={13} color="#94A3B8" />
                <Text style={styles.snapshotVenueText} numberOfLines={1}>
                  {activity.venueName || activity.location}
                  {activity.address ? ` • ${activity.address}` : ''}
                </Text>
              </View>
            </View>

            {/* Pricing & Bill Policy Box */}
            <View style={styles.pricingCard}>
              <View style={styles.pricingHeader}>
                <View style={styles.pricingIconContainer}>
                  <Ionicons name="cash-outline" size={18} color="#10B981" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.pricingSub}>REQUIRED CONTRIBUTION</Text>
                  <Text style={styles.pricingAmount}>{costDisplay}</Text>
                </View>
                <View style={styles.policyPill}>
                  <Text style={styles.policyPillText}>
                    {pricing?.type || activity.costSplit}
                  </Text>
                </View>
              </View>

              {pricing?.details ? (
                <View style={styles.detailsRow}>
                  <Ionicons name="information-circle-outline" size={14} color="#6EE7B7" />
                  <Text style={styles.detailsText}>{pricing.details}</Text>
                </View>
              ) : null}

              {/* Strict No-Negotiation Warning */}
              <View style={styles.noNegotiateBox}>
                <Ionicons name="shield-checkmark" size={16} color="#F59E0B" style={{ marginTop: 2 }} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={styles.noNegotiateTitle}>Strictly Non-Negotiable Price</Text>
                  <Text style={styles.noNegotiateDesc}>
                    You agree to pay the stated amount in full. Haggling, refusing to contribute, or negotiating costs with the host or companions is strictly prohibited on DT.
                  </Text>
                </View>
              </View>
            </View>

            {/* Core Terms List */}
            <View style={styles.termsSection}>
              <Text style={styles.termsSectionTitle}>Community Commitments</Text>

              {/* Term 1: Attendance & Show up */}
              <View style={styles.termItem}>
                <View style={[styles.termIconBg, { backgroundColor: 'rgba(99, 102, 241, 0.15)' }]}>
                  <Ionicons name="checkmark-done-circle" size={18} color="#818CF8" />
                </View>
                <View style={styles.termContent}>
                  <Text style={styles.termTitle}>Show-Up Accountability</Text>
                  <Text style={styles.termText}>
                    The host records whether you showed up after the hangout. Ghosting, no-shows, or flaking without notice lowers your DT Reliability Score.
                  </Text>
                </View>
              </View>

              {/* Term 2: Punctuality */}
              <View style={styles.termItem}>
                <View style={[styles.termIconBg, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                  <Ionicons name="alarm" size={18} color="#FBBF24" />
                </View>
                <View style={styles.termContent}>
                  <Text style={styles.termTitle}>Punctuality & Respect</Text>
                  <Text style={styles.termText}>
                    Companions plan around this hangout. Please arrive on time at the designated location ({activity.dateTime}).
                  </Text>
                </View>
              </View>

              {/* Term 3: Code of conduct */}
              <View style={styles.termItem}>
                <View style={[styles.termIconBg, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
                  <Ionicons name="hand-left" size={18} color="#F87171" />
                </View>
                <View style={styles.termContent}>
                  <Text style={styles.termTitle}>Zero Tolerance Safety Policy</Text>
                  <Text style={styles.termText}>
                    Harassment, discrimination, or disrespectful conduct leads to immediate expulsion and a permanent platform ban.
                  </Text>
                </View>
              </View>

              {/* Term 4: 2-Hour cancellation rule */}
              <View style={styles.termItem}>
                <View style={[styles.termIconBg, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                  <Ionicons name="time" size={18} color="#34D399" />
                </View>
                <View style={styles.termContent}>
                  <Text style={styles.termTitle}>2-Hour Cancellation Rule</Text>
                  <Text style={styles.termText}>
                    If an urgent emergency arises, you must leave the squad at least 2 hours before the start time so someone on the waitlist can take your spot.
                  </Text>
                </View>
              </View>
            </View>

            {/* Checkbox Acknowledgment */}
            <TouchableOpacity
              style={[styles.checkboxContainer, agreedToTerms && styles.checkboxContainerActive]}
              onPress={() => setAgreedToTerms(!agreedToTerms)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, agreedToTerms && styles.checkboxActive]}>
                {agreedToTerms && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
              </View>
              <Text style={styles.checkboxLabel}>
                I have read and agree to all hangout terms, commit to attending, and accept the non-negotiable payment terms.
              </Text>
            </TouchableOpacity>

            <View style={{ height: 20 }} />
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.footerRow}>
            <TouchableOpacity style={styles.cancelBtn} onPress={handleClose} activeOpacity={0.8}>
              <Text style={styles.cancelBtnText}>Decline</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.confirmBtn,
                !agreedToTerms && styles.confirmBtnDisabled,
                { backgroundColor: agreedToTerms ? '#10B981' : '#334155' },
              ]}
              onPress={handleConfirm}
              disabled={!agreedToTerms}
              activeOpacity={0.85}
            >
              <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.confirmBtnText}>Yes, I Agree & Commit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#0F1322',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '90%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: Spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  headerTextGroup: {
    flex: 1,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryBadgeText: {
    color: '#818CF8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E2338',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  bodyScroll: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  hangoutSnapshot: {
    backgroundColor: '#161B2E',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
  },
  snapshotTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  modeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  modeTagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  timeTag: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  snapshotTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 6,
  },
  snapshotVenueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  snapshotVenueText: {
    color: '#94A3B8',
    fontSize: 12,
    marginLeft: 4,
    flex: 1,
  },
  pricingCard: {
    backgroundColor: 'rgba(16, 185, 129, 0.06)',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
    marginBottom: Spacing.xl,
  },
  pricingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  pricingIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  pricingSub: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  pricingAmount: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  policyPill: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  policyPillText: {
    color: '#34D399',
    fontSize: 11,
    fontWeight: '700',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.sm,
    marginBottom: 10,
    gap: 6,
  },
  detailsText: {
    color: '#A7F3D0',
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },
  noNegotiateBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: Radii.md,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.25)',
  },
  noNegotiateTitle: {
    color: '#FBBF24',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  noNegotiateDesc: {
    color: '#FDE68A',
    fontSize: 11,
    lineHeight: 15,
  },
  termsSection: {
    marginBottom: Spacing.xl,
  },
  termsSectionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  termItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#141829',
    borderRadius: Radii.md,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  termIconBg: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  termContent: {
    flex: 1,
  },
  termTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  termText: {
    color: '#94A3B8',
    fontSize: 11,
    lineHeight: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B2E',
    borderRadius: Radii.md,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: Spacing.md,
  },
  checkboxContainerActive: {
    borderColor: '#10B981',
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#64748B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkboxLabel: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
    lineHeight: 17,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    gap: 12,
  },
  cancelBtn: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: Radii.full,
    backgroundColor: '#1E2338',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cancelBtnText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '700',
  },
  confirmBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radii.full,
  },
  confirmBtnDisabled: {
    opacity: 0.6,
  },
  confirmBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
