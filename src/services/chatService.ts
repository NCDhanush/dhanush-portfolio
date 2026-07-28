import type { FaqConfig } from '../types';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

/**
 * Rule-based FAQ responder.
 * Swap `getBotResponse` implementation with an async LLM call later —
 * the ChatWindow component only depends on this interface.
 */
export function getBotResponse(input: string, faq: FaqConfig): string {
  const normalized = input.toLowerCase().trim();
  if (!normalized) return faq.fallback;

  let bestMatch: { score: number; answer: string } | null = null;

  for (const pair of faq.pairs) {
    let score = 0;
    for (const keyword of pair.keywords) {
      if (normalized.includes(keyword.toLowerCase())) {
        score += keyword.split(' ').length;
      }
    }
    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { score, answer: pair.answer };
    }
  }

  return bestMatch?.answer ?? faq.fallback;
}

export function createMessage(
  sender: 'user' | 'bot',
  text: string
): ChatMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    sender,
    text,
    timestamp: new Date(),
  };
}
