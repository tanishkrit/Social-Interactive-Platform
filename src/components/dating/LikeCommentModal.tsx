import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DatingProfile } from '../../types/dating';
import { Radii, Spacing } from '../../theme';
import PremiumEmoji from '../PremiumEmoji';

interface LikeCommentModalProps {
  visible: boolean;
  profile: DatingProfile | null;
  targetItem?: {
    type: 'photo' | 'prompt';
    content: string;
    label?: string;
  } | null;
  onClose: () => void;
  onSubmit: (comment: string) => void;
}

export const LikeCommentModal: React.FC<LikeCommentModalProps> = ({
  visible,
  profile,
  targetItem,
  onClose,
  onSubmit,
}) => {
  const [comment, setComment] = useState('');

  if (!profile) return null;

  const handleSend = () => {
    onSubmit(comment.trim());
    setComment('');
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.backdrop}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.keyboardContainer}
          >
            <View style={styles.modalCard}>
              {/* Header */}
              <View style={styles.header}>
                <View style={styles.avatarRow}>
                  <Image source={{ uri: profile.avatar }} style={styles.avatar} />
                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.title}>Send a Like to {profile.name}</Text>
                    <Text style={styles.subtitle}>Stand out with an opening icebreaker</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Ionicons name="close" size={20} color="#94A3B8" />
                </TouchableOpacity>
              </View>

              {/* Target Item Preview if specific prompt or photo */}
              {targetItem && (
                <View style={styles.targetPreview}>
                  <View style={styles.targetTag}>
                    <Text style={styles.targetTagText}>
                      RESPONDING TO {targetItem.type === 'prompt' ? 'PROMPT' : 'PHOTO'}
                    </Text>
                  </View>
                  {targetItem.type === 'prompt' ? (
                    <View>
                      {targetItem.label && (
                        <Text style={styles.targetLabel}>{targetItem.label}</Text>
                      )}
                      <Text style={styles.targetContent}>"{targetItem.content}"</Text>
                    </View>
                  ) : (
                    <View style={styles.photoTargetRow}>
                      <Image source={{ uri: targetItem.content }} style={styles.miniPhoto} />
                      <Text style={styles.photoCaption} numberOfLines={2}>
                        {targetItem.label || 'Lifestyle Photo'}
                      </Text>
                    </View>
                  )}
                </View>
              )}

              {/* Comment Input */}
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.textInput}
                  placeholder={`Say something nice to ${profile.name}...`}
                  placeholderTextColor="#64748B"
                  multiline
                  maxLength={180}
                  value={comment}
                  onChangeText={setComment}
                  autoFocus
                />
                <Text style={styles.charCount}>{comment.length}/180</Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.sendBtn} onPress={handleSend} activeOpacity={0.85}>
                  <PremiumEmoji name="custom_dating" size={18} style={{ marginRight: 6 }} />
                  <Text style={styles.sendBtnText}>
                    {comment.trim() ? 'Send Like & Message' : 'Send Like'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  keyboardContainer: {
    width: '100%',
    alignItems: 'center',
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#16192A',
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.35)',
    shadowColor: '#FF2E63',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#FF2E63',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 11,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  targetPreview: {
    backgroundColor: 'rgba(255, 46, 99, 0.08)',
    borderRadius: Radii.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 46, 99, 0.2)',
  },
  targetTag: {
    marginBottom: 4,
  },
  targetTagText: {
    color: '#FF2E63',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  targetLabel: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  targetContent: {
    color: '#CBD5E1',
    fontSize: 13,
    fontStyle: 'italic',
  },
  photoTargetRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniPhoto: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 10,
  },
  photoCaption: {
    color: '#FFFFFF',
    fontSize: 12,
    flex: 1,
  },
  inputContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: Spacing.lg,
  },
  textInput: {
    color: '#FFFFFF',
    fontSize: 14,
    minHeight: 70,
    textAlignVertical: 'top',
  },
  charCount: {
    color: '#64748B',
    fontSize: 10,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: Radii.full,
  },
  cancelBtnText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '700',
  },
  sendBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF2E63',
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: Radii.full,
    shadowColor: '#FF2E63',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 4,
  },
  sendBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
