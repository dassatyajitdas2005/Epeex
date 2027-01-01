import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';

export type HighlightTone = 'blue' | 'amber' | 'lavender' | 'mint' | 'rose' | 'peach';

const LIGHT_TONE_CLASSES: Record<HighlightTone, string> = {
  blue: 'inline-block rounded-full bg-[#DBEAFE] px-2 py-0.5 font-semibold text-[#0F172A] leading-[1.35]',
  amber:
    'inline-block rounded-full bg-[#FEF3C7] px-2 py-0.5 font-semibold text-[#0F172A] leading-[1.35]',
  lavender:
    'inline-block rounded-full bg-[#EDE9FE] px-2 py-0.5 font-semibold text-[#0F172A] leading-[1.35]',
  mint: 'inline-block rounded-full bg-[#D1FAE5] px-2 py-0.5 font-semibold text-[#0F172A] leading-[1.35]',
  rose: 'inline-block rounded-full bg-[#FFE4E6] px-2 py-0.5 font-semibold text-[#0F172A] leading-[1.35]',
  peach:
    'inline-block rounded-full bg-[#FFEDD5] px-2 py-0.5 font-semibold text-[#0F172A] leading-[1.35]',
};

const DARK_TONE_CLASSES: Record<HighlightTone, string> = {
  blue: 'inline-block rounded-full bg-sky-500/25 px-2 py-0.5 font-semibold text-sky-200 leading-[1.35]',
  amber:
    'inline-block rounded-full bg-amber-500/25 px-2 py-0.5 font-semibold text-amber-200 leading-[1.35]',
  lavender:
    'inline-block rounded-full bg-violet-500/25 px-2 py-0.5 font-semibold text-violet-200 leading-[1.35]',
  mint: 'inline-block rounded-full bg-emerald-500/25 px-2 py-0.5 font-semibold text-emerald-200 leading-[1.35]',
  rose: 'inline-block rounded-full bg-rose-500/25 px-2 py-0.5 font-semibold text-rose-200 leading-[1.35]',
  peach:
    'inline-block rounded-full bg-orange-500/25 px-2 py-0.5 font-semibold text-orange-200 leading-[1.35]',
};

const PILL_KEYWORD_GROUPS: Record<HighlightTone, string[]> = {
  blue: [
    'minimum viable product',
    'product-market fit',
    'value proposition',
    'business model',
    'business strategy',
    'target audience',
    'target market',
    'niche market',
    'entrepreneurship',
    'entrepreneur',
    'MVP',
  ],
  amber: [
    'customer acquisition cost',
    'post-money valuation',
    'pre-money valuation',
    'net profit margin',
    'break-even point',
    'working capital',
    'unit economics',
    'gross margin',
    'gross profit',
    'net profit',
    'cash inflow',
    'cash outflow',
    'cash flow',
    'burn rate',
    'valuation',
    'revenue',
    'profit',
    'EBITDA',
    'EBIT',
    'CAC',
    'LTV',
    'ROI',
    'ROE',
    'ROA',
    'TAM',
    'SAM',
    'SOM',
    'ARR',
    'MRR',
  ],
  lavender: [
    'customer experience',
    'customer discovery',
    'customer acquisition',
    'brand differentiation',
    'brand positioning',
    'brand preference',
    'repeat purchase',
    'basket breaker',
    'pain point',
    'customers',
  ],
  mint: [
    'competitive advantage',
    'market opportunity',
    'digital distribution',
    'sustainability',
    'profitability',
    'scalability',
    'bootstrapping',
    'execution',
    'growth',
  ],
  rose: [
    'secondary research',
    'primary research',
    'governance',
    'compliance',
    'leadership',
    'stakeholders',
    'resilience',
    'founders',
    'startup',
  ],
  peach: [
    'white space',
    'innovation',
    'analytics',
    'strategy',
    'pricing',
    'equity',
    'funding',
  ],
};

// Important terms that render as crisp bold text (not pill background) for visual variety
const BOLD_TERMS: string[] = [
  'product thinking',
  'product architecture',
  'consistent quality',
  'decision-making',
  'problem-solving',
  'business plan',
  'value creation',
  'market size',
  'real-world',
  'unicorn-scale',
  'operating expenses',
  'customer value',
  'financial performance',
  'distribution channels',
  'long-term value',
  'break-even',
  'consumer behaviour',
  'underserved customer',
  'product development',
  'risk management',
  'capital expenditure',
  'shareholders',
];

type MatchStyle = { kind: 'pill'; tone: HighlightTone } | { kind: 'bold' };

const KEYWORD_STYLE_MAP = new Map<string, MatchStyle>();
const ALL_KEYWORDS: string[] = [];

(Object.keys(PILL_KEYWORD_GROUPS) as HighlightTone[]).forEach((tone) => {
  for (const term of PILL_KEYWORD_GROUPS[tone]) {
    KEYWORD_STYLE_MAP.set(term.toLowerCase(), { kind: 'pill', tone });
    ALL_KEYWORDS.push(term);
  }
});

for (const term of BOLD_TERMS) {
  const lower = term.toLowerCase();
  if (!KEYWORD_STYLE_MAP.has(lower)) {
    KEYWORD_STYLE_MAP.set(lower, { kind: 'bold' });
    ALL_KEYWORDS.push(term);
  }
}

ALL_KEYWORDS.sort((a, b) => b.length - a.length);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const KEYWORD_REGEX = new RegExp(
  `\\b(${ALL_KEYWORDS.map(escapeRegex).join('|')})\\b`,
  'gi'
);

export interface HighlightState {
  pillCount: number;
  boldCount: number;
  seen: Set<string>;
}

export function HighlightedSegment({
  text,
  state,
  maxPills = 3,
  maxBolds = 3,
}: {
  text: string;
  state: HighlightState;
  maxPills?: number;
  maxBolds?: number;
}) {
  const { isDark } = useTheme();
  const rendered = renderHighlightedPlainText(text, state, isDark, maxPills, maxBolds);
  return <>{rendered}</>;
}

export function renderHighlightedPlainText(
  text: string,
  state: HighlightState,
  isDark = false,
  maxPills = 3,
  maxBolds = 3
): React.ReactNode {
  if (!text || (state.pillCount >= maxPills && state.boldCount >= maxBolds)) {
    return text;
  }

  KEYWORD_REGEX.lastIndex = 0;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = KEYWORD_REGEX.exec(text)) !== null) {
    if (state.pillCount >= maxPills && state.boldCount >= maxBolds) break;
    const matched = match[0];
    const normalized = matched.toLowerCase();
    if (state.seen.has(normalized)) continue;

    const style = KEYWORD_STYLE_MAP.get(normalized);
    if (!style) continue;

    if (style.kind === 'pill' && state.pillCount >= maxPills) continue;
    if (style.kind === 'bold' && state.boldCount >= maxBolds) continue;

    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    state.seen.add(normalized);

    if (style.kind === 'pill') {
      state.pillCount += 1;
      const cls = isDark ? DARK_TONE_CLASSES[style.tone] : LIGHT_TONE_CLASSES[style.tone];
      parts.push(
        <span key={`${match.index}-${normalized}`} className={cls}>
          {matched}
        </span>
      );
    } else {
      state.boldCount += 1;
      parts.push(
        <strong
          key={`${match.index}-${normalized}`}
          className={isDark ? 'font-bold text-white' : 'font-bold text-[#0F1E3E]'}
        >
          {matched}
        </strong>
      );
    }

    lastIndex = match.index + matched.length;
  }

  if (parts.length === 0) return text;
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}
