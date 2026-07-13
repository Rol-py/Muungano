import knowledgeBase from '../../data/knowledge.json';

export const CHAT_CATEGORIES = [
  { value: 'historia', label: 'Historia' },
  { value: 'muungano', label: 'Mambo ya Muungano' },
  { value: 'faida', label: 'Faida' },
  { value: 'changamoto', label: 'Changamoto' },
  { value: 'muundo-wa-serikali', label: 'Muundo wa Serikali' },
  { value: 'uraia', label: 'Uraia' },
  { value: 'elimu', label: 'Elimu' },
  { value: 'uchumi', label: 'Uchumi' },
  { value: 'utalii', label: 'Utalii' },
  { value: 'utamaduni', label: 'Utamaduni' },
  { value: 'faq', label: 'Maswali ya Kawaida' },
];

function normalize(str) {
  return str.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '');
}

function scoreEntry(entry, queryWords) {
  const haystack = normalize(`${entry.question} ${entry.keywords.join(' ')}`);
  return queryWords.reduce(
    (score, word) => (haystack.includes(word) ? score + 1 : score),
    0
  );
}

/**
 * answerQuery — the entire "AI" surface area. Swap this function's body
 * for a real API call later (e.g. Anthropic/OpenAI) without changing any
 * component that imports it, as long as the returned shape stays the
 * same: { answer, matchedEntry, suggestions }.
 */
export function answerQuery(query) {
  const queryWords = normalize(query)
    .split(/\s+/)
    .filter((w) => w.length > 1);

  if (queryWords.length === 0) {
    return {
      answer: 'Tafadhali andika swali lako, au chagua mojawapo ya mada hapo juu.',
      matchedEntry: null,
      suggestions: knowledgeBase.slice(0, 3),
    };
  }

  const scored = knowledgeBase
    .map((entry) => ({ entry, score: scoreEntry(entry, queryWords) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      answer:
        'Samahani, sina jibu la moja kwa moja kwa swali hilo bado. Jaribu kuuliza kwa maneno tofauti, au chagua mada hapo juu.',
      matchedEntry: null,
      suggestions: knowledgeBase.slice(0, 3),
    };
  }

  const best = scored[0].entry;
  const related = knowledgeBase
    .filter((e) => e.category === best.category && e.id !== best.id)
    .slice(0, 2);

  return { answer: best.answer, matchedEntry: best, suggestions: related };
}

export function questionsForCategory(category) {
  return knowledgeBase.filter((e) => e.category === category);
}

export function allQuestions() {
  return knowledgeBase;
}
