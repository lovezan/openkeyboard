import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { PillChip } from '../../src/components/ui/PillChip';
import { Colors, Gradients, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';
import { rewriteWithGemini, generateSmartReplies } from '../../src/services/gemini';

const { width } = Dimensions.get('window');

const QUICK_ACTIONS = ['✨ Rewrite', '📝 Fix', '↔ Shorten', '↕ Expand', '🌍 Translate', '🎭 Tone', '···'];
const KEYS_ROW1 = ['Q','W','E','R','T','Y','U','I','O','P'];
const KEYS_ROW2 = ['A','S','D','F','G','H','J','K','L'];
const KEYS_ROW3 = ['⇧','Z','X','C','V','B','N','M','⌫'];
const SMART_REPLIES = ['Happy to reschedule! 💪', "Let me check my schedule", "Can we hop on a quick call?"];

const CHAT_MESSAGES = [
  { from: 'Sarah', text: "Hey! Quick update — client loved the design but wants it by Friday 😬" },
  { from: 'Sarah', text: "Can you make that work?" },
];

export default function KeyboardPreviewScreen() {
  const [inputText, setInputText] = useState('yeah sure no problem');
  const [loading, setLoading] = useState(false);
  const [smartLoading, setSmartLoading] = useState(false);
  const [rewritten, setRewritten] = useState<string | null>(null);
  const [smartReplies, setSmartReplies] = useState(['Happy to make Friday work! 💪', "Let me check my schedule", "Can we hop on a quick call?"]);
  const { activeTone, subscriptionTier, incrementUsage } = useAppStore();

  // Load smart replies from Gemini on mount
  useEffect(() => {
    loadSmartReplies();
  }, [activeTone]);

  const loadSmartReplies = async () => {
    setSmartLoading(true);
    try {
      const context = CHAT_MESSAGES.map((m) => `${m.from}: ${m.text}`);
      const replies = await generateSmartReplies(context, activeTone);
      setSmartReplies(replies);
    } catch (e) {
      // keep default replies on failure
    } finally {
      setSmartLoading(false);
    }
  };

  const handleRewrite = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    try {
      const context = CHAT_MESSAGES.map((m) => m.text).join(' ');
      const result = await rewriteWithGemini(inputText, activeTone, context);
      setRewritten(result.text);
      incrementUsage();
    } catch (e) {
      setRewritten("Sure, I can make Friday work! I'll prioritize it.");
    } finally {
      setLoading(false);
    }
  };

  const applyRewrite = () => {
    if (rewritten) {
      setInputText(rewritten);
      setRewritten(null);
    }
  };

  return (
    <View style={styles.root}>
      {/* Chat context */}
      <View style={styles.chatArea}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>Sarah 💼</Text>
          <PillChip label="Formal" selected size="sm" />
        </View>

        {CHAT_MESSAGES.map((m, i) => (
          <View key={i} style={styles.bubble}>
            <Text style={styles.bubbleName}>{m.from}</Text>
            <Text style={styles.bubbleText}>{m.text}</Text>
          </View>
        ))}

        {/* Input field */}
        <View style={styles.inputRow}>
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            style={styles.textInput}
            multiline
            placeholderTextColor={Colors.outline}
          />
        </View>

        {/* Rewrite compare card */}
        {rewritten && (
          <View style={styles.compareCard}>
            <Text style={styles.compareLabel}>Original:</Text>
            <Text style={styles.compareOriginal}>"{inputText}"</Text>
            <View style={styles.divider} />
            <Text style={styles.compareLabel}>✨ Suggestion:</Text>
            <Text style={styles.compareSuggestion}>"{rewritten}"</Text>
            <View style={styles.compareActions}>
              <TouchableOpacity style={styles.applyBtn} onPress={applyRewrite}>
                <LinearGradient colors={Gradients.primary} style={styles.applyGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                  <Text style={styles.applyText}>✓ Apply</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={styles.dismissBtn} onPress={() => setRewritten(null)}>
                <Text style={styles.dismissText}>✗ Dismiss</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* Keyboard area */}
      <View style={styles.keyboardArea}>
        {/* Smart Reply strip */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.smartReplyStrip} contentContainerStyle={styles.smartReplyContent}>
          <Text style={styles.smartReplyLabel}>💬</Text>
          {smartLoading ? (
            <View style={{ paddingHorizontal: 16, justifyContent: 'center' }}>
              <ActivityIndicator size="small" color={Colors.primary} />
            </View>
          ) : smartReplies.map((r) => (
            <TouchableOpacity key={r} style={styles.smartReplyChip} onPress={() => setInputText(r)}>
              <Text style={styles.smartReplyText}>{r}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* AI Action Toolbar */}
        <View style={styles.aiToolbar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.aiToolbarContent}>
            {QUICK_ACTIONS.map((a, i) => (
              <TouchableOpacity
                key={a}
                style={[styles.actionChip, i === 0 && styles.actionChipActive]}
                onPress={i === 0 ? handleRewrite : undefined}
              >
                {loading && i === 0 ? (
                  <ActivityIndicator size="small" color={Colors.primary} />
                ) : (
                  <Text style={[styles.actionChipText, i === 0 && styles.actionChipTextActive]}>{a}</Text>
                )}
              </TouchableOpacity>
            ))}
            <View style={styles.tonePill}>
              <Text style={styles.tonePillText}>💼 {activeTone}</Text>
            </View>
          </ScrollView>
        </View>

        {/* QWERTY */}
        <View style={styles.keyboard}>
          <View style={styles.kbRow}>
            {KEYS_ROW1.map((k) => (
              <TouchableOpacity key={k} style={styles.key} onPress={() => setInputText(t => t + k.toLowerCase())}>
                <Text style={styles.keyText}>{k}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={[styles.kbRow, { paddingHorizontal: 16 }]}>
            {KEYS_ROW2.map((k) => (
              <TouchableOpacity key={k} style={styles.key} onPress={() => setInputText(t => t + k.toLowerCase())}>
                <Text style={styles.keyText}>{k}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.kbRow}>
            {KEYS_ROW3.map((k) => (
              <TouchableOpacity
                key={k}
                style={[styles.key, (k === '⇧' || k === '⌫') && styles.keySpecial]}
                onPress={() => k === '⌫' && setInputText(t => t.slice(0, -1))}
              >
                <Text style={styles.keyText}>{k}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.kbBottomRow}>
            <TouchableOpacity style={styles.globeKey}>
              <Text style={styles.globeKeyText}>🌐</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.spaceBar} onPress={() => setInputText(t => t + ' ')}>
              <Text style={styles.spaceBarText}>space</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.returnKey}>
              <Text style={styles.returnKeyText}>return</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  chatArea: {
    flex: 1,
    backgroundColor: Colors.surfaceLowest,
    paddingHorizontal: Spacing.xl,
    paddingTop: 60,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  chatName: { ...Typography.headlineMd, color: Colors.onSurface },
  bubble: {
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.lg,
    borderBottomLeftRadius: 4,
    padding: 12,
    marginBottom: 8,
    maxWidth: '85%',
  },
  bubbleName: { ...Typography.labelSm, color: Colors.primary, marginBottom: 4 },
  bubbleText: { ...Typography.bodyMd, color: Colors.onSurface, lineHeight: 20 },
  inputRow: {
    backgroundColor: Colors.surfaceContainer,
    borderRadius: Radius.lg,
    padding: 12,
    marginTop: 8,
  },
  textInput: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
    minHeight: 44,
  },
  compareCard: {
    backgroundColor: Colors.surfaceLow,
    borderRadius: Radius.xl,
    padding: 16,
    marginTop: 12,
    ...Shadows.purpleGlow,
  },
  compareLabel: { ...Typography.labelMd, color: Colors.onSurfaceVariant, marginBottom: 4 },
  compareOriginal: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, fontStyle: 'italic' },
  divider: { height: 1, backgroundColor: Colors.surfaceHighest, marginVertical: 10 },
  compareSuggestion: { ...Typography.bodyMd, color: Colors.onSurface, fontWeight: '600' },
  compareActions: { flexDirection: 'row', gap: 12, marginTop: 14 },
  applyBtn: { flex: 1, borderRadius: Radius.lg, overflow: 'hidden' },
  applyGradient: { height: 42, alignItems: 'center', justifyContent: 'center' },
  applyText: { ...Typography.titleMd, color: '#fff', fontWeight: '700' },
  dismissBtn: {
    flex: 1,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.lg,
  },
  dismissText: { ...Typography.titleMd, color: Colors.onSurfaceVariant },
  keyboardArea: { backgroundColor: Colors.surfaceDim, paddingBottom: 8 },
  smartReplyStrip: { height: 52, backgroundColor: Colors.surfaceLow },
  smartReplyContent: { paddingHorizontal: 12, alignItems: 'center', gap: 8 },
  smartReplyLabel: { fontSize: 18 },
  smartReplyChip: {
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 8,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smartReplyText: { ...Typography.labelLg, color: Colors.onSurface },
  aiToolbar: {
    backgroundColor: 'rgba(53,53,52,0.85)',
    height: 48,
    justifyContent: 'center',
  },
  aiToolbarContent: { paddingHorizontal: 12, alignItems: 'center', gap: 8 },
  actionChip: {
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
  },
  actionChipActive: { backgroundColor: 'rgba(138,43,226,0.3)' },
  actionChipText: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  actionChipTextActive: { color: Colors.primary },
  tonePill: {
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tonePillText: { ...Typography.labelLg, color: Colors.primary },
  keyboard: { padding: 8, gap: 6 },
  kbRow: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  key: {
    width: (width - 16 - 54) / 10,
    height: 42,
    backgroundColor: Colors.keyBg,
    borderRadius: Radius.key,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keySpecial: { width: (width - 16 - 54) / 10 + 4, backgroundColor: Colors.surfaceHigh },
  keyText: { ...Typography.keyLg, color: Colors.keyText },
  kbBottomRow: { flexDirection: 'row', gap: 6, justifyContent: 'center' },
  globeKey: {
    width: 44,
    height: 42,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.key,
    alignItems: 'center',
    justifyContent: 'center',
  },
  globeKeyText: { fontSize: 18 },
  spaceBar: {
    flex: 1,
    height: 42,
    backgroundColor: Colors.spaceBarBg,
    borderRadius: Radius.key,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spaceBarText: { ...Typography.labelLg, color: Colors.onSurfaceVariant },
  returnKey: {
    width: 80,
    height: 42,
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.key,
    alignItems: 'center',
    justifyContent: 'center',
  },
  returnKeyText: { ...Typography.keySm, color: Colors.onSurface },
});
