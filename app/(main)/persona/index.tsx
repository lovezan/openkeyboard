import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { Colors, Gradients, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';

export default function PersonaListScreen() {
  const { personas } = useAppStore();

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>Personas</Text>
        <TouchableOpacity onPress={() => router.push('/(main)/persona/create')} style={styles.addBtn}>
          <Ionicons name="add" size={22} color={Colors.primary} />
          <Text style={styles.addText}>New</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.subtitle}>
        Saved writing identities. Switch instantly from the keyboard.
      </Text>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {personas.map((p) => (
          <GlassCard key={p.id} glow style={styles.personaCard}>
            <View style={styles.cardHeader}>
              <View style={styles.personaIconCircle}>
                <Text style={styles.personaEmoji}>{p.icon}</Text>
              </View>
              <View style={styles.personaInfo}>
                <Text style={styles.personaName}>{p.name}</Text>
                <View style={styles.toneBadge}>
                  <Text style={styles.toneText}>{p.tone}</Text>
                </View>
              </View>
              <Text style={styles.usageCount}>{p.usageCount} uses</Text>
            </View>
            <Text style={styles.personaDesc} numberOfLines={2}>{p.description}</Text>
            <View style={styles.exampleRow}>
              <Text style={styles.exampleLabel}>Example: </Text>
              <Text style={styles.example} numberOfLines={1}>"{p.examplePhrase}"</Text>
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => router.push('/(main)/persona/create')}>
              <Text style={styles.editText}>Edit →</Text>
            </TouchableOpacity>
          </GlassCard>
        ))}

        {/* Add new CTA */}
        <TouchableOpacity
          style={styles.addCard}
          onPress={() => router.push('/(main)/persona/create')}
        >
          <Ionicons name="add-circle-outline" size={32} color={Colors.primary} />
          <Text style={styles.addCardText}>Create New Persona</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
    marginBottom: 4,
  },
  title: { ...Typography.displaySm, color: Colors.onSurface },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  addText: { ...Typography.labelLg, color: Colors.primary },
  subtitle: { ...Typography.labelLg, color: Colors.onSurfaceVariant, paddingHorizontal: Spacing.xl, marginBottom: 20 },
  list: { paddingHorizontal: Spacing.xl, paddingBottom: 120, gap: 14 },
  personaCard: {},
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  personaIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personaEmoji: { fontSize: 22 },
  personaInfo: { flex: 1 },
  personaName: { ...Typography.headlineSm, color: Colors.onSurface },
  toneBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 4,
  },
  toneText: { ...Typography.labelSm, color: Colors.primary },
  usageCount: { ...Typography.labelSm, color: Colors.outline },
  personaDesc: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginBottom: 8 },
  exampleRow: { flexDirection: 'row', alignItems: 'flex-start' },
  exampleLabel: { ...Typography.labelLg, color: Colors.primary },
  example: { ...Typography.bodyMd, color: Colors.onSurface, flex: 1, fontStyle: 'italic' },
  editBtn: { alignSelf: 'flex-end', marginTop: 8 },
  editText: { ...Typography.labelLg, color: Colors.primary },
  addCard: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    borderStyle: 'dashed',
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    flexDirection: 'row',
  },
  addCardText: { ...Typography.bodyMd, color: Colors.primary },
});
