import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ActivityItem } from '../types/activity';
import { Radii, Spacing } from '../theme';
import PremiumEmoji from './PremiumEmoji';

const { width } = Dimensions.get('window');

interface HostReviewModalProps {
  visible: boolean;
  activity: ActivityItem;
  onClose: () => void;
  onSubmit: (
    reviews: Record<
      string,
      { attended: boolean; rating: number; tags: string[]; note?: string }
    >
  ) => void;
}

const ATTENDED_TAGS = [
  'Punctual ⏱️',
  'Great Energy 🔥',
  'Polite & Respectful 🙌',
  'Team Player 🤝',
  'Fun Conversation 💬',
  'Late arrival ⏳',
];

const NOSHOW_TAGS = [
  'Ghosted without notice ⚠️',
  'Cancelled last minute',
  'Unresponsive',
];

export const HostReviewModal: React.FC<HostReviewModalProps> = ({
  visible,
  activity,
  onClose,
  onSubmit,
}) => {
  // Only review non-host participants
  const participantsToReview = activity.participants.filter((p) => !p.isHost);

  // Local state for each participant's review
  const [reviews, setReviews] = useState<
    Record<string, { attended: boolean; rating: number; tags: string[]; note: string }>
  >(() => {
    const init: Record<
      string,
      { attended: boolean; rating: number; tags: string[]; note: string }
    > = {};
    participantsToReview.forEach((p) => {
      init[p.id] = {
        attended: p.attended !== false, // default to true
        rating: p.review?.rating || 5,
        tags: p.review?.tags || ['Great Energy 🔥'],
        note: p.review?.note || '',
      };
    });
    return init;
  });

  const handleToggleAttendance = (userId: string, attended: boolean) => {
    setReviews((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        attended,
        rating: attended ? 5 : 1,
        tags: attended ? ['Great Energy 🔥'] : ['Ghosted without notice ⚠️'],
      },
    }));
  };

  const handleSetRating = (userId: string, rating: number) => {
    setReviews((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        rating,
      },
    }));
  };

  const handleToggleTag = (userId: string, tag: string) => {
    setReviews((prev) => {
      const currentTags = prev[userId]?.tags || [];
      const updatedTags = currentTags.includes(tag)
        ? currentTags.filter((t) => t !== tag)
        : [...currentTags, tag];

      return {
        ...prev,
        [userId]: {
          ...prev[userId],
          tags: updatedTags,
        },
      };
    });
  };

  const handleSetNote = (userId: string, note: string) => {
    setReviews((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        note,
      },
    }));
  };

  const handleSubmitAll = () => {
    onSubmit(reviews);
    Alert.alert(
      'Attendance & Reviews Recorded',
      'Thank you for keeping the DT community safe and reliable! Participant profiles and reliability scores have been updated.',
      [{ text: 'OK', onPress: onClose }]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={{ flex: 1 }}>
              <View style={styles.badgeRow}>
                <View style={styles.pulseDot} />
                <Text style={styles.headerTag}>HOST POST-HANGOUT EVALUATION</Text>
              </View>
              <Text style={styles.modalTitle}>Check-in Attendance & Reviews</Text>
              <Text style={styles.modalSubtitle} numberOfLines={1}>
                {activity.title}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={22} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.reviewScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.trustBanner}>
              <Ionicons name="shield-checkmark" size={18} color="#10B981" style={{ marginRight: 8 }} />
              <Text style={styles.trustBannerText}>
                Your check-ins directly maintain community trust and help everyone connect with reliable companions.
              </Text>
            </View>

            {participantsToReview.length === 0 ? (
              <View style={styles.emptyParticipants}>
                <Text style={styles.emptyText}>No other participants joined this hangout.</Text>
              </View>
            ) : (
              participantsToReview.map((p) => {
                const userReview = reviews[p.id] || {
                  attended: true,
                  rating: 5,
                  tags: ['Great Energy 🔥'],
                  note: '',
                };

                return (
                  <View key={p.id} style={styles.participantReviewCard}>
                    {/* User profile row */}
                    <View style={styles.userHeaderRow}>
                      <Image source={{ uri: p.avatar }} style={styles.userAvatar} />
                      <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={styles.userName}>{p.name}</Text>
                        <Text style={styles.userHandle}>@{p.username} • {p.gender || 'Companion'}</Text>
                      </View>
                    </View>

                    {/* Question 1: Did they show up? */}
                    <Text style={styles.fieldLabel}>DID {p.name.toUpperCase()} SHOW UP?</Text>
                    <View style={styles.attendanceToggleRow}>
                      <TouchableOpacity
                        style={[
                          styles.attendanceBtn,
                          userReview.attended && styles.attendanceBtnShowed,
                        ]}
                        onPress={() => handleToggleAttendance(p.id, true)}
                        activeOpacity={0.8}
                      >
                        <Ionicons
                          name="checkmark-circle"
                          size={18}
                          color={userReview.attended ? '#10B981' : '#64748B'}
                          style={{ marginRight: 6 }}
                        />
                        <Text
                          style={[
                            styles.attendanceBtnText,
                            userReview.attended && { color: '#10B981', fontWeight: '800' },
                          ]}
                        >
                          Showed Up ✅
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.attendanceBtn,
                          !userReview.attended && styles.attendanceBtnNoShow,
                        ]}
                        onPress={() => handleToggleAttendance(p.id, false)}
                        activeOpacity={0.8}
                      >
                        <Ionicons
                          name="close-circle"
                          size={18}
                          color={!userReview.attended ? '#EF4444' : '#64748B'}
                          style={{ marginRight: 6 }}
                        />
                        <Text
                          style={[
                            styles.attendanceBtnText,
                            !userReview.attended && { color: '#EF4444', fontWeight: '800' },
                          ]}
                        >
                          No-Show (Ghosted) ❌
                        </Text>
                      </TouchableOpacity>
                    </View>

                    {/* If Showed Up -> Show Star Rating */}
                    {userReview.attended ? (
                      <View style={styles.ratingSection}>
                        <Text style={styles.fieldLabel}>RATING</Text>
                        <View style={styles.starsRow}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <TouchableOpacity
                              key={star}
                              onPress={() => handleSetRating(p.id, star)}
                              style={styles.starTouch}
                            >
                              <Ionicons
                                name={star <= userReview.rating ? 'star' : 'star-outline'}
                                size={26}
                                color={star <= userReview.rating ? '#F59E0B' : '#475569'}
                              />
                            </TouchableOpacity>
                          ))}
                          <Text style={styles.ratingNumber}>{userReview.rating}.0 / 5.0</Text>
                        </View>
                      </View>
                    ) : null}

                    {/* Vibe Feedback Tags */}
                    <Text style={styles.fieldLabel}>FEEDBACK BADGES</Text>
                    <View style={styles.tagsCloud}>
                      {(userReview.attended ? ATTENDED_TAGS : NOSHOW_TAGS).map((tag) => {
                        const isSelected = userReview.tags.includes(tag);
                        return (
                          <TouchableOpacity
                            key={tag}
                            style={[
                              styles.feedbackChip,
                              isSelected && styles.feedbackChipSelected,
                            ]}
                            onPress={() => handleToggleTag(p.id, tag)}
                          >
                            <Text
                              style={[
                                styles.feedbackChipText,
                                isSelected && styles.feedbackChipTextSelected,
                              ]}
                            >
                              {tag}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>

                    {/* Optional Host Note */}
                    <Text style={styles.fieldLabel}>HOST NOTE (OPTIONAL)</Text>
                    <TextInput
                      style={styles.noteInput}
                      placeholder={
                        userReview.attended
                          ? 'Add a short note on how they were as a companion...'
                          : 'Mention if they notified you or completely ghosted...'
                      }
                      placeholderTextColor="#64748B"
                      value={userReview.note}
                      onChangeText={(val) => handleSetNote(p.id, val)}
                    />
                  </View>
                );
              })
            )}

            {participantsToReview.length > 0 && (
              <TouchableOpacity
                style={styles.submitAllBtn}
                onPress={handleSubmitAll}
                activeOpacity={0.85}
              >
                <PremiumEmoji name="custom_clubbing" size={20} style={{ marginRight: 8 }} />
                <Text style={styles.submitAllBtnText}>Finalize Attendance & Reviews</Text>
              </TouchableOpacity>
            )}

            <View style={{ height: 40 }} />
          </ScrollView>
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
  modalContent: {
    backgroundColor: '#0F121F',
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    maxHeight: '92%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  headerTag: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  modalSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: '#1C2033',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
    marginBottom: Spacing.md,
  },
  trustBannerText: {
    color: '#D1FAE5',
    fontSize: 12,
    lineHeight: 16,
    flex: 1,
  },
  reviewScroll: {},
  emptyParticipants: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  participantReviewCard: {
    backgroundColor: '#161A2B',
    borderRadius: Radii.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  userHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  userAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: '#6366F1',
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  userHandle: {
    color: '#94A3B8',
    fontSize: 12,
  },
  fieldLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 6,
    marginTop: Spacing.sm,
  },
  attendanceToggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  attendanceBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: Radii.md,
    backgroundColor: '#1E2338',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  attendanceBtnShowed: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: '#10B981',
  },
  attendanceBtnNoShow: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderColor: '#EF4444',
  },
  attendanceBtnText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  ratingSection: {
    marginTop: Spacing.xs,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starTouch: {
    padding: 3,
  },
  ratingNumber: {
    color: '#F59E0B',
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 10,
  },
  tagsCloud: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  feedbackChip: {
    backgroundColor: '#1E2338',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  feedbackChipSelected: {
    backgroundColor: 'rgba(99, 102, 241, 0.25)',
    borderColor: '#6366F1',
  },
  feedbackChipText: {
    color: '#94A3B8',
    fontSize: 11,
  },
  feedbackChipTextSelected: {
    color: '#E0E7FF',
    fontWeight: '700',
  },
  noteInput: {
    backgroundColor: '#1E2338',
    borderRadius: Radii.md,
    padding: Spacing.sm,
    color: '#FFFFFF',
    fontSize: 13,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  submitAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: Radii.full,
    marginTop: Spacing.md,
    shadowColor: '#10B981',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  submitAllBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
