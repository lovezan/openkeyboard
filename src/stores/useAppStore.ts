import { create } from 'zustand';

export type ToneMode =
  | 'professional'
  | 'friendly'
  | 'romantic'
  | 'playful'
  | 'apologetic'
  | 'persuasive'
  | 'kind'
  | 'formal'
  | 'confident'
  | 'casual';

export type SubscriptionTier = 'free' | 'pro';

export interface Persona {
  id: string;
  name: string;
  icon: string;
  tone: ToneMode;
  description: string;
  examplePhrase: string;
  emojiUsage: 'never' | 'sometimes' | 'often';
  usageCount: number;
}

export interface RelationshipProfile {
  id: string;
  nickname: string;
  tone: ToneMode;
  notes: string;
  initial: string;
  color: string;
}

interface AppState {
  // Onboarding
  onboardingComplete: boolean;
  keyboardEnabled: boolean;
  setOnboardingComplete: (v: boolean) => void;
  setKeyboardEnabled: (v: boolean) => void;

  // AI Settings
  activeTone: ToneMode;
  setActiveTone: (tone: ToneMode) => void;
  activePersonaId: string | null;
  setActivePersonaId: (id: string | null) => void;

  // Subscription
  subscriptionTier: SubscriptionTier;
  setSubscriptionTier: (tier: SubscriptionTier) => void;
  aiUsageToday: number;
  incrementUsage: () => void;

  // Personas
  personas: Persona[];
  addPersona: (p: Persona) => void;
  deletePersona: (id: string) => void;

  // Relationships
  relationships: RelationshipProfile[];
  addRelationship: (r: RelationshipProfile) => void;
  deleteRelationship: (id: string) => void;

  // Privacy toggles
  styleMemoryEnabled: boolean;
  usageStatsEnabled: boolean;
  setStyleMemory: (v: boolean) => void;
  setUsageStats: (v: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  onboardingComplete: false,
  keyboardEnabled: false,
  setOnboardingComplete: (v) => set({ onboardingComplete: v }),
  setKeyboardEnabled: (v) => set({ keyboardEnabled: v }),

  activeTone: 'professional',
  setActiveTone: (tone) => set({ activeTone: tone }),
  activePersonaId: null,
  setActivePersonaId: (id) => set({ activePersonaId: id }),

  subscriptionTier: 'free',
  setSubscriptionTier: (tier) => set({ subscriptionTier: tier }),
  aiUsageToday: 7,
  incrementUsage: () => set((s) => ({ aiUsageToday: s.aiUsageToday + 1 })),

  personas: [
    {
      id: '1',
      name: 'Corporate Mode',
      icon: '💼',
      tone: 'professional',
      description: 'Always formal, precise, and professional.',
      examplePhrase: "I'll see you at 3 PM — looking forward to it.",
      emojiUsage: 'never',
      usageCount: 42,
    },
    {
      id: '2',
      name: 'Casual Me',
      icon: '🌊',
      tone: 'casual',
      description: 'Relaxed, friendly, occasional humor.',
      examplePhrase: "Hey! Sounds great, let's do it 😄",
      emojiUsage: 'sometimes',
      usageCount: 18,
    },
  ],
  addPersona: (p) => set((s) => ({ personas: [...s.personas, p] })),
  deletePersona: (id) =>
    set((s) => ({ personas: s.personas.filter((p) => p.id !== id) })),

  relationships: [
    {
      id: '1',
      nickname: 'Sarah — My Manager',
      tone: 'formal',
      notes: 'Concise, professional, no emoji.',
      initial: 'S',
      color: '#8A2BE2',
    },
    {
      id: '2',
      nickname: 'Mom ❤️',
      tone: 'friendly',
      notes: 'Warm, loving tone. Emoji welcome.',
      initial: 'M',
      color: '#5D3587',
    },
  ],
  addRelationship: (r) => set((s) => ({ relationships: [...s.relationships, r] })),
  deleteRelationship: (id) =>
    set((s) => ({ relationships: s.relationships.filter((r) => r.id !== id) })),

  styleMemoryEnabled: true,
  usageStatsEnabled: true,
  setStyleMemory: (v) => set({ styleMemoryEnabled: v }),
  setUsageStats: (v) => set({ usageStatsEnabled: v }),
}));
