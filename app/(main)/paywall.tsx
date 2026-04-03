import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GradientButton } from '../../src/components/ui/GradientButton';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { Colors, Gradients, Typography, Spacing, Radius, Shadows } from '../../src/theme';
import { useAppStore } from '../../src/stores/useAppStore';

const FEATURES = [
  'Unlimited AI rewrites daily',
  'All 10 tone modes unlocked',
  'Relationship profiles + personas',
  'Personal style memory',
  'Multi-language translation',
  'Voice-to-polished message',
];

const PLANS = [
  { id: 'yearly', label: 'Yearly', price: '$59.99/yr', perMonth: '$5.00/mo', badge: 'Save 50% 🔥', popular: true },
  { id: 'monthly', label: 'Monthly', price: '$9.99/mo', perMonth: null, badge: null, popular: false },
];

export default function PaywallScreen() {
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'monthly'>('yearly');
  const { setSubscriptionTier } = useAppStore();

  const handleSubscribe = () => {
    setSubscriptionTier('pro');
    router.back();
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Close */}
      <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
        <Ionicons name="close" size={24} color={Colors.onSurfaceVariant} />
      </TouchableOpacity>

      {/* Badge */}
      <View style={styles.center}>
        <LinearGradient colors={Gradients.secondary} style={styles.proBadge} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text style={styles.proBadgeText}>✦ LUMINA PRO</Text>
        </LinearGradient>
        <Text style={styles.limitNote}>You've reached your daily limit</Text>
        <Text style={styles.headline}>Unlock Unlimited AI</Text>
      </View>

      {/* Features */}
      <GlassCard glow style={styles.featuresCard}>
        {FEATURES.map((f) => (
          <View key={f} style={styles.featureRow}>
            <Text style={styles.check}>✓ </Text>
            <Text style={styles.featureText}>{f}</Text>
          </View>
        ))}
      </GlassCard>

      {/* Plan selector */}
      <View style={styles.planRow}>
        {PLANS.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            style={[styles.planCard, selectedPlan === plan.id && styles.planCardActive]}
            onPress={() => setSelectedPlan(plan.id as any)}
          >
            {plan.badge && (
              <View style={styles.planBadge}>
                <Text style={styles.planBadgeText}>{plan.badge}</Text>
              </View>
            )}
            <Text style={[styles.planLabel, selectedPlan === plan.id && styles.planLabelActive]}>
              {plan.label}
            </Text>
            <Text style={[styles.planPrice, selectedPlan === plan.id && styles.planPriceActive]}>
              {plan.price}
            </Text>
            {plan.perMonth && (
              <Text style={styles.planPerMonth}>{plan.perMonth}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* CTA */}
      <GradientButton
        title="Start 3-Day Free Trial →"
        onPress={handleSubscribe}
        style={styles.cta}
      />
      <Text style={styles.trialNote}>
        Then {selectedPlan === 'yearly' ? '$59.99/year' : '$9.99/month'} · Cancel anytime
      </Text>

      {/* Social proof */}
      <Text style={styles.socialProof}>⭐⭐⭐⭐⭐  Loved by 50,000+ users</Text>

      {/* Footer */}
      <View style={styles.footer}>
        {['Restore Purchase', 'Privacy', 'Terms'].map((item, i) => (
          <React.Fragment key={item}>
            <TouchableOpacity>
              <Text style={styles.footerLink}>{item}</Text>
            </TouchableOpacity>
            {i < 2 && <Text style={styles.footerDot}>·</Text>}
          </React.Fragment>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  content: { paddingHorizontal: Spacing.xl, paddingBottom: 48 },
  closeBtn: { paddingTop: 60, alignSelf: 'flex-end', padding: 8 },
  center: { alignItems: 'center', marginBottom: 24 },
  proBadge: {
    borderRadius: Radius.pill,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginBottom: 10,
  },
  proBadgeText: { ...Typography.titleLg, color: '#fff', fontWeight: '700', letterSpacing: 1 },
  limitNote: { ...Typography.labelLg, color: Colors.onSurfaceVariant, marginBottom: 8 },
  headline: { ...Typography.displayMd, color: Colors.onSurface, textAlign: 'center' },
  featuresCard: { marginBottom: 20 },
  featureRow: { flexDirection: 'row', marginBottom: 10 },
  check: { ...Typography.bodyMd, color: Colors.primary, fontWeight: '700' },
  featureText: { ...Typography.bodyMd, color: Colors.onSurface, flex: 1 },
  planRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  planCard: {
    flex: 1,
    backgroundColor: Colors.surfaceHigh,
    borderRadius: Radius.xl,
    padding: 16,
    alignItems: 'center',
    position: 'relative',
    overflow: 'visible',
  },
  planCardActive: {
    backgroundColor: Colors.secondaryContainer,
    ...Shadows.purpleGlow,
  },
  planBadge: {
    position: 'absolute',
    top: -12,
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  planBadgeText: { ...Typography.labelSm, color: '#fff', fontWeight: '700' },
  planLabel: { ...Typography.labelMd, color: Colors.onSurfaceVariant, marginTop: 16 },
  planLabelActive: { color: Colors.primary },
  planPrice: { ...Typography.headlineMd, color: Colors.onSurface, marginTop: 4 },
  planPriceActive: { color: Colors.primary },
  planPerMonth: { ...Typography.labelSm, color: Colors.onSurfaceVariant, marginTop: 2 },
  cta: { width: '100%', marginBottom: 10 },
  trialNote: { ...Typography.labelSm, color: Colors.outline, textAlign: 'center', marginBottom: 20 },
  socialProof: { ...Typography.labelLg, color: Colors.onSurfaceVariant, textAlign: 'center', marginBottom: 20 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  footerLink: { ...Typography.labelSm, color: Colors.outline },
  footerDot: { ...Typography.labelSm, color: Colors.outlineVariant },
});
