/**
 * Gemini AI Service — OpenKeyboard AI
 * Uses the Gemini 1.5 Flash API for fast, low-latency text rewrites.
 * API key from EXPO_PUBLIC_GEMINI_API_KEY environment variable.
 */

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export type ToneMode =
  | 'professional' | 'friendly' | 'romantic' | 'playful'
  | 'apologetic' | 'persuasive' | 'kind' | 'formal'
  | 'confident' | 'casual';

const TONE_INSTRUCTIONS: Record<ToneMode, string> = {
  professional: 'Clear, confident, and business-appropriate. No emoji.',
  friendly: 'Warm, approachable, conversational. Light emoji OK.',
  romantic: 'Tender, heartfelt, affectionate.',
  playful: 'Fun, light-hearted, witty. Emoji welcome.',
  apologetic: 'Sincere, humble, empathetic. Acknowledge impact.',
  persuasive: 'Bold, results-focused, compelling. Call to action.',
  kind: 'Gentle, empathetic, supportive.',
  formal: 'Polished, structured, professional. No contractions.',
  confident: 'Direct, assured, no hedging language.',
  casual: 'Relaxed, easy-going, like texting a friend.',
};

export interface RewriteResult {
  text: string;
  toneApplied: ToneMode;
  originalLength: number;
  rewrittenLength: number;
}

export async function rewriteWithGemini(
  originalText: string,
  tone: ToneMode,
  contextMessage?: string,
): Promise<RewriteResult> {
  if (!GEMINI_API_KEY) {
    // Fallback for when no API key is available
    return {
      text: `[${tone}] ${originalText}`,
      toneApplied: tone,
      originalLength: originalText.length,
      rewrittenLength: originalText.length,
    };
  }

  const contextPrompt = contextMessage
    ? `\nContext (message being replied to): "${contextMessage}"\n`
    : '';

  const prompt = `You are an AI writing assistant embedded in a mobile keyboard called OpenKeyboard AI.
Rewrite the following message in a ${tone} tone.
Tone Instructions: ${TONE_INSTRUCTIONS[tone]}
${contextPrompt}
RULES:
- Keep the same core meaning and intent
- Do NOT add extra sentences unless needed for the tone
- Do NOT explain what you changed
- Return ONLY the rewritten message text, nothing else
- Keep it concise and natural-sounding

Original message: "${originalText}"

Rewritten message:`;

  const response = await fetch(GEMINI_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 200,
        topP: 0.9,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const rewritten = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? originalText;

  return {
    text: rewritten,
    toneApplied: tone,
    originalLength: originalText.length,
    rewrittenLength: rewritten.length,
  };
}

export async function generateSmartReplies(
  conversationMessages: string[],
  tone: ToneMode,
): Promise<string[]> {
  if (!GEMINI_API_KEY) {
    return [
      'Sure, sounds good!',
      "Let me check and get back to you",
      "Can we discuss this further?",
    ];
  }

  const conversation = conversationMessages.join('\n');
  const prompt = `You are a smart reply generator for a mobile keyboard called OpenKeyboard AI.
Given this conversation, generate exactly 3 short, natural reply options.
Tone: ${tone} — ${TONE_INSTRUCTIONS[tone]}

Conversation:
${conversation}

Rules:
- Each reply must be on its own line
- Keep replies SHORT (under 15 words each)
- They should each feel like a different approach/angle
- Do NOT number them or add bullets
- Do NOT add quotes or punctuation around them

3 Replies:`;

  const response = await fetch(GEMINI_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 150,
      },
    }),
  });

  if (!response.ok) {
    return ["Sure, works for me!", "Let me check on that", "Can we talk about it?"];
  }

  const data = await response.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? '';
  const replies = raw.split('\n').map((s: string) => s.trim()).filter(Boolean).slice(0, 3);
  return replies.length >= 2 ? replies : ["Sure, works for me!", "Let me check on that", "Can we talk?"];
}
