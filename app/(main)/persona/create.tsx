import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { PillChip } from '../../src/components/ui/PillChip';
import { GradientButton } from '../../src/components/ui/GradientButton';
import { Colors, Typography, Spacing, Radius } from '../../src/theme';
import { useAppStore, ToneMode, Persona } from '../../src/stores/useAppStore';

const ICONS = ['🎩', '🌊', '💼', '🦋', '⚡', '🎭', '🔥', '🧊'];
const TONES: ToneMode[] = ['professional', 'friendly', 'casual', 'confident', 'kind', 'formal'];
const EMOJI_OPTIONS = ['never', 'sometimes', 'often'] as const;

const EXAMPLE_REWRITES: Record<string, string> = {
  professional: "I'll see you at 3 PM — looking forward to it.",
  friendly: "Hey! That sounds great, see you at 3! 😊",
  casual: "Cool, 3 works!",
  confident: "3 PM it is. See you then.",
  kind: "Of course! I'd be happy to meet at 3 PM.",
  formal: "I confirm our meeting at 3:00 PM. Thank you.",
};

export default function PersonaCreateScreen() {
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('🎩');
  const [selectedTone, setSelectedTone] = useState<ToneMode>('professional');
  const [description, setDescription] = useState('');
  const [examplePhrase, setExamplePhrase] = useState('');
  const [emojiUsage, setEmojiUsage] = useState<'never' | 'sometimes' | 'often'>('never');
  const { addPersona } = useAppStore();

  const handleSave = () => {
    if (!name.trim()) return;
    addPersona({
      id: Date.now().toString(),
      name: name.trim(),
      icon: selectedIcon,
      tone: selectedTone,
      description: description.trim(),
      examplePhrase: examplePhrase.trim() || EXAMPLE_REWRITES[selectedTone],
      emojiUsage,
      usageCount: 0,
    });
    router.back();
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.title}>Create Persona</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveLink}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Icon selector */}
      <Text style={styles.fieldLabel}>Choose Icon</Text>
      <View style={styles.iconRow}>
        {ICONS.map((icon) => (
          <TouchableOpacity
            key={icon}
            style={[styles.iconOption, selectedIcon === icon && styles.iconOptionActive]}
            onPress={() => setSelectedIcon(icon)}
          >
            <Text style={styles.iconEmoji}>{icon}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Name */}
      <Text style={styles.fieldLabel}>Persona Name</Text>
      <View style={styles.underlineInput}>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g. Corporate Me"
          placeholderTextColor={Colors.outline}
          style={styles.inputText}
        />
      </View>

      {/* Tone */}
      <Text style={styles.fieldLabel}>Default Tone</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.toneRow}>
        {TONES.map((t) => (
          <PillChip
            key={t}
            label={t}
            selected={selectedTone === t}
            onPress={() => setSelectedTone(t)}
          />
        ))}
      </ScrollView>

      {/* Description */}
      <Text style={styles.fieldLabel}>Style Description</Text>
      <View style={styles.underlineInput}>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="How should this persona write?"
          placeholderTextColor={Colors.outline}
          style={[styles.inputText, { minHeight: 60 }]}
          multiline
        />
      </View>

      {/* Example phrase */}
      <Text style={styles.fieldLabel}>Example Phrase (optional)</Text>
      <View style={styles.underlineInput}>
        <TextInput
          value={examplePhrase}
          onChangeText={setExamplePhrase}
          placeholder={`e.g. "${EXAMPLE_REWRITES[selectedTone]}"`}
          placeholderTextColor={Colors.outline}
          style={styles.inputText}
        />
      </View>

      {/* Emoji usage */}
      <Text style={styles.fieldLabel}>Emoji Usage</Text>
      <View style={styles.emojiToggleRow}>
        {EMOJI_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.emojiToggle, emojiUsage === opt && styles.emojiToggleActive]}
            onPress={() => setEmojiUsage(opt)}
          >
            <Text style={[styles.emojiToggleText, emojiUsage === opt && styles.emojiToggleTextActive]}>
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* AI Preview */}
      <GlassCard glow style={styles.previewCard}>
        <Text style={styles.previewTitle}>✨ AI Preview</Text>
        <Text style={styles.previewOriginal}>Original: "yeah see you at 3"</Text>
        <Ionicons name="arrow-down" size={14} color={Colors.primary} style={{ marginVertical: 4 }} />
        <Text style={styles.previewRewritten}>"{EXAMPLE_REWRITES[selectedTone]}"</Text>
      </GlassCard>

      <GradientButton title="Save Persona" onPress={handleSave} style={styles.saveBtn} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  content: { paddingHorizontal: Spacing.xl, paddingBottom: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    marginBottom: 24,
  },
  title: { ...Typography.headlineLg, color: Colors.onSurface },
  saveLink: { ...Typography.headlineSm, color: Colors.primary },
  fieldLabel: { ...Typography.labelMd, color: Colors.onSurfaceVariant, marginBottom: 10, marginTop: 16 },
  iconRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  iconOption: {
    width: 46,
    height: 46,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconOptionActive: { backgroundColor: Colors.secondaryContainer },
  iconEmoji: { fontSize: 22 },
  underlineInput: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.outlineVariant,
    paddingBottom: 8,
  },
  inputText: { ...Typography.bodyMd, color: Colors.onSurface },
  toneRow: { gap: 8, paddingBottom: 4 },
  emojiToggleRow: { flexDirection: 'row', gap: 0, overflow: 'hidden', borderRadius: Radius.lg, backgroundColor: Colors.surfaceHigh },
  emojiToggle: { flex: 1, height: 40, alignItems: 'center', justifyContent: 'center' },
  emojiToggleActive: { backgroundColor: Colors.secondaryContainer },
  emojiToggleText: { ...Typography.labelMd, color: Colors.onSurfaceVariant, textTransform: 'capitalize' },
  emojiToggleTextActive: { color: Colors.primary },
  previewCard: { marginTop: 24 },
  previewTitle: { ...Typography.headlineSm, color: Colors.primary, marginBottom: 8 },
  previewOriginal: { ...Typography.bodySm, color: Colors.onSurfaceVariant, fontStyle: 'italic' },
  previewRewritten: { ...Typography.bodyMd, color: Colors.onSurface, fontWeight: '600' },
  saveBtn: { width: '100%', marginTop: 24 },
});
