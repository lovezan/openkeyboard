import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Gradients, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';

const { width } = Dimensions.get('window');

const CHAT = [
  { from: 'Alex 👨‍💻', text: "Hey! Quick update — the client loved the design but wants it done by Friday. Can you make that work?" },
  { from: 'Alex 👨‍💻', text: "Let me know what you think 🙏" },
];

const SMART_REPLIES = [
  { text: "Yes, I can make Friday work! 💪", ai: true },
  { text: "I'll need to check my schedule first", ai: false },
  { text: "Can we hop on a quick call?", ai: true },
];

export default function SmartRepliesScreen() {
  const [selected, setSelected] = useState<number | null>(null);
  const { activeTone } = useAppStore();

  return (
    <View style={styles.root}>
      {/* Header */}
      <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        <Text style={styles.headerTitle}>Smart Replies Demo</Text>
      </TouchableOpacity>

      {/* Chat area */}
      <ScrollView style={styles.chatArea} contentContainerStyle={styles.chatContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.contactName}>Alex 👨‍💻</Text>
        {CHAT.map((m, i) => (
          <View key={i} style={styles.bubble}>
            <Text style={styles.bubbleText}>{m.text}</Text>
            <Text style={styles.bubbleTime}>Just now</Text>
          </View>
        ))}
      </ScrollView>

      {/* Smart reply section */}
      <View style={styles.smartSection}>
        {/* Label */}
        <View style={styles.smartLabelRow}>
          <View style={styles.smartLabelBadge}>
            <Text style={styles.smartLabelText}>💬 Smart Replies</Text>
          </View>
          <Text style={styles.smartLabelSub}>AI read the conversation</Text>
        </View>

        {/* Reply cards */}
        {SMART_REPLIES.map((r, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.replyCard, selected === i && styles.replyCardSelected]}
            onPress={() => setSelected(i)}
          >
            {r.ai && (
              <View style={styles.aiMark}>
                <Text style={styles.aiMarkText}>✨</Text>
              </View>
            )}
            <Text style={[styles.replyText, selected === i && styles.replyTextSelected]}>{r.text}</Text>
          </TouchableOpacity>
        ))}

        {/* Send selected reply */}
        {selected !== null && (
          <TouchableOpacity style={styles.sendRow} onPress={() => router.back()}>
            <LinearGradient colors={Gradients.primary} style={styles.sendBtn} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              <Text style={styles.sendText}>Send Reply</Text>
              <Ionicons name="send" size={16} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Active tone row */}
        <View style={styles.toneRow}>
          <Text style={styles.toneLabel}>Active tone:</Text>
          <TouchableOpacity style={styles.toneBadge} onPress={() => router.push('/(main)/tone-selector')}>
            <Text style={styles.toneText}>💼 {activeTone} · Change →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 12,
  },
  headerTitle: { ...Typography.headlineMd, color: Colors.onSurface },
  chatArea: { flex: 1, backgroundColor: Colors.surfaceLowest },
  chatContent: { padding: Spacing.xl },
  contactName: { ...Typography.headlineMd, color: Colors.onSurface, marginBottom: 16 },
  bubble: {
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.lg,
    borderBottomLeftRadius: 4,
    padding: 14,
    marginBottom: 10,
    maxWidth: '85%',
  },
  bubbleText: { ...Typography.bodyMd, color: Colors.onSurface, lineHeight: 22 },
  bubbleTime: { ...Typography.labelSm, color: Colors.outline, marginTop: 6, textAlign: 'right' },
  smartSection: {
    backgroundColor: Colors.surfaceLow,
    paddingHorizontal: Spacing.xl,
    paddingTop: 16,
    paddingBottom: 32,
    gap: 10,
    ...Shadows.purpleGlow,
  },
  smartLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  smartLabelBadge: {
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  smartLabelText: { ...Typography.labelLg, color: Colors.primary },
  smartLabelSub: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  replyCard: {
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.xl,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  replyCardSelected: {
    backgroundColor: Colors.secondaryContainer,
    ...Shadows.purpleGlow,
  },
  aiMark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiMarkText: { fontSize: 12 },
  replyText: { ...Typography.bodyMd, color: Colors.onSurface, flex: 1 },
  replyTextSelected: { color: Colors.primary, fontWeight: '600' },
  sendRow: { borderRadius: Radius.xl, overflow: 'hidden' },
  sendBtn: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: Radius.xl,
  },
  sendText: { ...Typography.headlineSm, color: '#fff' },
  toneRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  toneLabel: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  toneBadge: {
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  toneText: { ...Typography.labelLg, color: Colors.primary },
});
