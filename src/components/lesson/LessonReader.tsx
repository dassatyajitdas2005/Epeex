import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BookMarked,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  Compass,
  ExternalLink,
  Info,
  ListChecks,
  Scale,
  Sparkles,
  Target,
} from 'lucide-react';
import { Card, HandDrawnTickDoodle, InlineRichText, ProgressBar } from '@/components/ui/Primitives';
import { cn } from '@/lib/utils';
import type { ContentBlock, LessonReference } from '@/types';

const CELEBRATION_RE =
  /\b(congratulat\w*|milestone|hats off|your next chapter|completed?)\b/i;

function isCelebrationNote(label?: string, text?: string): boolean {
  return CELEBRATION_RE.test(label ?? '') || CELEBRATION_RE.test(text ?? '');
}

function Quote66Doodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 34"
      fill="none"
      aria-hidden="true"
      className={cn('w-9 h-7 select-none pointer-events-none', className)}
    >
      {/* Amber offset shadow layer */}
      <path
        d="M11.5 5.5C6.2 8.7 3.8 13.7 3.8 19.6c0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L11.5 5.5zm19.5 0c-5.3 3.2-7.7 8.2-7.7 14.1 0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L31 5.5z"
        fill="#FBBF24"
        transform="translate(2.5, 2)"
      />
      {/* Crisp dark ink outline */}
      <path
        d="M11.5 5.5C6.2 8.7 3.8 13.7 3.8 19.6c0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L11.5 5.5zm19.5 0c-5.3 3.2-7.7 8.2-7.7 14.1 0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L31 5.5z"
        stroke="#0F1E3E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrushUnderlineDoodle({
  color = '#FF5A5F',
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 10"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('w-24 h-2 mt-1 select-none pointer-events-none', className)}
    >
      <path
        d="M2 6.5C32 3.2 76 2.8 117 5.2"
        stroke={color}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CelebrationRaysDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden="true"
      className={cn('w-14 h-9 select-none pointer-events-none', className)}
    >
      {/* Golden starburst rays */}
      <path
        d="M16 24L8 12M28 20L27 6M40 23L50 11"
        stroke="#F59E0B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Mint sparkle star */}
      <path
        d="M54 22l1.8 4.2 4.2 1.8-4.2 1.8L54 34l-1.8-4.2L48 28l4.2-1.8L54 22z"
        fill="#00C4A7"
      />
      {/* Coral accent dot */}
      <circle cx="8" cy="30" r="2.5" fill="#FF5A5F" />
    </svg>
  );
}

function SparkleAccentDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn('w-11 h-11 select-none pointer-events-none', className)}
    >
      <path
        d="M32 6l2.1 5.4 5.4 2.1-5.4 2.1L32 21l-2.1-5.4-5.4-2.1 5.4-2.1L32 6z"
        fill="#00C4A7"
      />
      <path
        d="M14 22l1.4 3.6 3.6 1.4-3.6 1.4L14 32l-1.4-3.6L9 27l3.6-1.4L14 22z"
        fill="#FBBF24"
      />
      <circle cx="38" cy="33" r="2.2" fill="#FF5A5F" />
    </svg>
  );
}

function StarPointDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn('w-4 h-4 shrink-0 select-none pointer-events-none', className)}
    >
      {/* Offset golden-amber star fill */}
      <path
        d="M18 4.5l3.9 7.9 8.7 1.3-6.3 6.1 1.5 8.7L18 24.4l-7.8 4.1 1.5-8.7-6.3-6.1 8.7-1.3L18 4.5z"
        fill="#FBBF24"
        transform="translate(1.8, 1.5)"
      />
      {/* Crisp dark-ink hand-drawn outline */}
      <path
        d="M18 4.5l3.9 7.9 8.7 1.3-6.3 6.1 1.5 8.7L18 24.4l-7.8 4.1 1.5-8.7-6.3-6.1 8.7-1.3L18 4.5z"
        stroke="#0F1E3E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarRibbonBadge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'inline-flex h-10 w-9 items-center justify-center rounded-b-full bg-white/95 shadow-sm border border-amber-200/70',
        className
      )}
    >
      <StarPointDoodle className="w-5 h-5" />
    </div>
  );
}

function StarCornerTab({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-b-full bg-[#F8FAFC] border-x border-b border-slate-200/80 shadow-2xs',
        className
      )}
    >
      <StarPointDoodle className="w-5 h-5" />
    </div>
  );
}

function LightbulbDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      aria-hidden="true"
      className={cn('w-8 h-9 shrink-0 select-none pointer-events-none', className)}
    >
      {/* Offset warm amber glow */}
      <path
        d="M20 5c-6.6 0-12 5.2-12 11.7 0 4.2 2.2 7.8 5.5 9.9.9.6 1.5 1.5 1.7 2.5l.3 1.4h9l.3-1.4c.2-1 .8-1.9 1.7-2.5 3.3-2.1 5.5-5.7 5.5-9.9C32 10.2 26.6 5 20 5z"
        fill="#FBBF24"
        transform="translate(2, 1.5)"
      />
      {/* Crisp dark ink outline */}
      <path
        d="M20 5c-6.6 0-12 5.2-12 11.7 0 4.2 2.2 7.8 5.5 9.9.9.6 1.5 1.5 1.7 2.5l.3 1.4h9l.3-1.4c.2-1 .8-1.9 1.7-2.5 3.3-2.1 5.5-5.7 5.5-9.9C32 10.2 26.6 5 20 5z"
        stroke="#0F1E3E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Filament */}
      <path
        d="M17.5 30.5v-8.2c0-1.6-1.8-2.5-1.8-4.3 0-1.4 1.1-2.5 2.5-2.5 1.2 0 1.8.8 1.8 1.8 0-1 .6-1.8 1.8-1.8 1.4 0 2.5 1.1 2.5 2.5 0 1.8-1.8 2.7-1.8 4.3v8.2"
        stroke="#0F1E3E"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Base lines */}
      <path
        d="M15.5 34h9M16.5 37.5h7"
        stroke="#0F1E3E"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SmoothArrowDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      aria-hidden="true"
      className={cn('w-4.5 h-3.5 shrink-0 select-none pointer-events-none text-[#FF5A5F]', className)}
    >
      <path
        d="M2 8.2c5.5-.3 11.5-.3 18-.1m0 0l-4.8-4.6M20 8.1l-4.8 4.6"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SpiralBulletDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('w-4 h-4 shrink-0 select-none pointer-events-none', className)}
    >
      <path
        d="M12.5 11.5c.8 0 1.4.7 1.2 1.5-.3 1.2-1.7 1.9-2.9 1.5-1.8-.5-2.6-2.5-2-4.2.8-2.2 3.4-3.3 5.6-2.4 2.8 1.1 4 4.4 2.8 7.1-1.4 3.2-5.3 4.6-8.5 3.1-3.6-1.7-5-6.1-3.2-9.7"
        stroke="#F59E0B"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RedBrushCircleDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 50"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none absolute -inset-x-2.5 -inset-y-1.5 w-[calc(100%+20px)] h-[calc(100%+12px)] z-0',
        className
      )}
    >
      <path
        d="M92 9C66 3 22 6 9 20c-12 13 10 24 47 25 36 1 58-9 56-21-2-10-28-16-54-14"
        stroke="#FF5A5F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function pickCardIconByMeaning(title: string, description: string): React.ReactNode | null {
  const text = `${title} ${description}`.toLowerCase();
  if (/\b(product|inventory|package|deliver|operations|supply|scamper|prototype|asset)\b/.test(text)) {
    return <BoxPackageDoodle className="mt-0.5" />;
  }
  if (/\b(business|market|company|enterprise|b2b|b2c|c2c|d2c|ownership|startup|stakeholder|industry|ecosystem)\b/.test(text)) {
    return <BriefcaseDoodle className="mt-0.5" />;
  }
  if (/\b(action|execute|execution|risk|urgency|speed|test|decide|decision|respond|builder|discipline|pivot)\b/.test(text)) {
    return <LightningBoltDoodle className="mt-0.5" />;
  }
  if (/\b(idea|creativ|innovat|learn|think|mindset|observe|insight|value|strength|motivation|research)\b/.test(text)) {
    return <LightbulbDoodle className="w-7 h-8 mt-0.5" />;
  }
  return null;
}

function DashedLoopArrowDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 40"
      fill="none"
      aria-hidden="true"
      className={cn('w-16 h-7 shrink-0 select-none pointer-events-none', className)}
    >
      <path
        d="M4 28C22 34 38 10 48 16c8 5 2 18-7 13-8-4-4-19 13-20 14-1 26 6 35 12"
        stroke="#CBD5E1"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="5 5"
      />
      <path
        d="M84 14l6 7-8.5 1.5"
        stroke="#CBD5E1"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CurrencySparkDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      aria-hidden="true"
      className={cn('w-12 h-9 shrink-0 select-none pointer-events-none', className)}
    >
      {/* Spark rays */}
      <path
        d="M36 7l-1.5 7M46 13l-6 4.5M50 23l-7 0.5"
        stroke="#FF5A5F"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Rupee / currency doodle */}
      <path
        d="M10 14h15M10 21h15M14 14c4.5 0 7 2.2 7 5.5S18.5 25 13 25l8 11"
        stroke="#FF5A5F"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 24h11M27 29.5h11M30 24c3.5 0 5.5 1.7 5.5 4.2S33.5 32.5 29 32.5l6.5 8.5"
        stroke="#F59E0B"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PushpinDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={cn('w-9 h-9 shrink-0 select-none pointer-events-none drop-shadow-xs', className)}
    >
      {/* White sticker outline behind pin */}
      <path
        d="M27 6l11 11-4 4-3-1-6 6 2 5-3 3-7-7-8 8-2-2 8-8-7-7 3-3 5 2 6-6-1-3 4-4z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Pin needle */}
      <path
        d="M16 28L7 37"
        stroke="#0F1E3E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Pin head & body in EPEEX red */}
      <path
        d="M27 7l10 10-3.5 3.5-3-1-6 6 1.5 4.5-3 3-12-12 3-3 4.5 1.5 6-6-1-3L27 7z"
        fill="#FF5A5F"
        stroke="#0F1E3E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const COMPANY_DOMAIN_MAP: Record<string, string> = {
  spacex: 'spacex.com',
  tesla: 'tesla.com',
  apple: 'apple.com',
  airbnb: 'airbnb.com',
  zerodha: 'zerodha.com',
  darwinbox: 'darwinbox.com',
  odoo: 'odoo.com',
  zoho: 'zoho.com',
  amul: 'amul.com',
  pepsico: 'pepsico.com',
  openai: 'openai.com',
  vivo: 'vivo.com',
  dell: 'dell.com',
  samsung: 'samsung.com',
  sap: 'sap.com',
  netflix: 'netflix.com',
  toyota: 'toyota.com',
  nvidia: 'nvidia.com',
  ikea: 'ikea.com',
  upi: 'npci.org.in',
  amazon: 'amazon.com',
  uber: 'uber.com',
  google: 'google.com',
  nike: 'nike.com',
  canva: 'canva.com',
  spotify: 'spotify.com',
  duolingo: 'duolingo.com',
  lenskart: 'lenskart.com',
  wise: 'wise.com',
  flipkart: 'flipkart.com',
  zomato: 'zomato.com',
  swiggy: 'swiggy.com',
  razorpay: 'razorpay.com',
  meesho: 'meesho.com',
  dunzo: 'dunzo.com',
  boat: 'boat-lifestyle.com',
  'd-mart': 'dmartindia.com',
  dyson: 'dyson.com',
  'cirque du soleil': 'cirquedusoleil.com',
  'lijjat papad': 'lijjat.com',
  'southwest airlines': 'southwest.com',
  'reliance jio': 'jio.com',
  'procter & gamble': 'pg.com',
  'p&g': 'pg.com',
  nykaa: 'nykaa.com',
  fevicol: 'pidilite.com',
  'asian paints': 'asianpaints.com',
  zara: 'zara.com',
  infosys: 'infosys.com',
  "domino's": 'dominos.com',
  walmart: 'walmart.com',
  starbucks: 'starbucks.com',
  'tata group': 'tata.com',
  patagonia: 'patagonia.com',
  unilever: 'unilever.com',
  stripe: 'stripe.com',
  shopify: 'shopify.com',
  salesforce: 'salesforce.com',
  nintendo: 'nintendo.com',
  dropbox: 'dropbox.com',
  zappos: 'zappos.com',
  buffer: 'buffer.com',
  microsoft: 'microsoft.com',
  meta: 'meta.com',
  mckinsey: 'mckinsey.com',
  bain: 'bain.com',
  'coca-cola': 'coca-cola.com',
  "mcdonald's": 'mcdonalds.com',
};

function CompanyLogoBadge({ company }: { company: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const key = company.trim().toLowerCase();
  const domain =
    COMPANY_DOMAIN_MAP[key] ??
    Object.entries(COMPANY_DOMAIN_MAP).find(([k]) => key.includes(k))?.[1];

  const logoUrl = domain
    ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`
    : null;

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs overflow-hidden">
      {logoUrl && !imgFailed ? (
        <img
          src={logoUrl}
          alt={`${company} logo`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="font-display text-sm font-extrabold text-[#FF5A5F]">
          {company.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

function BoxPackageDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={cn('w-8 h-8 shrink-0 select-none pointer-events-none', className)}
    >
      <rect x="8" y="9" width="28" height="27" rx="5" fill="#14B8A6" transform="translate(2, 2)" />
      <rect x="7" y="8" width="28" height="27" rx="5" stroke="#0F1E3E" strokeWidth="2.2" />
      <path d="M16 8v10h10V8" stroke="#0F1E3E" strokeWidth="2.2" strokeLinejoin="round" />
      <path
        d="M21 29v-6m0 0l-2.5 2.5M21 23l2.5 2.5M28 29v-6m0 0l-2.5 2.5M28 23l2.5 2.5M19 32h11"
        stroke="#0F1E3E"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BriefcaseDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={cn('w-8 h-8 shrink-0 select-none pointer-events-none', className)}
    >
      <rect x="8" y="14" width="28" height="21" rx="5" fill="#0EA5E9" transform="translate(2, 2)" />
      <rect x="7" y="13" width="28" height="21" rx="5" stroke="#0F1E3E" strokeWidth="2.2" />
      <path d="M16 13v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke="#0F1E3E" strokeWidth="2.2" />
      <path d="M7 22h28M15 22v3M27 22v3" stroke="#0F1E3E" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function LightningBoltDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      aria-hidden="true"
      className={cn('w-7 h-8 shrink-0 select-none pointer-events-none', className)}
    >
      <path
        d="M23 5L9 23h10l-3 15 15-19H21l2-14z"
        fill="#FBBF24"
        transform="translate(2, 2)"
      />
      <path
        d="M23 5L9 23h10l-3 15 15-19H21l2-14z"
        stroke="#0F1E3E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CartoonAvatarDoodle({
  variant = 0,
  className,
}: {
  variant?: number;
  className?: string;
}) {
  const palettes = [
    { bg: '#FFE4E6', shirt: '#FF5A5F', hair: '#4C1D95' }, // Coral Red
    { bg: '#FEF3C7', shirt: '#F59E0B', hair: '#78350F' }, // Warm Amber
    { bg: '#D1FAE5', shirt: '#10B981', hair: '#1E293B' }, // Mint Green
    { bg: '#E0F2FE', shirt: '#0EA5E9', hair: '#312E81' }, // Sky Blue
  ];
  const p = palettes[variant % palettes.length];
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className={cn('w-11 h-11 rounded-xl shrink-0 select-none pointer-events-none', className)}
    >
      <rect width="56" height="56" rx="14" fill={p.bg} />
      {/* Shoulders / Shirt */}
      <path
        d="M10 56c1.5-10 8.5-15 18-15s16.5 5 18 15H10z"
        fill={p.shirt}
      />
      {/* Neck */}
      <rect x="24" y="34" width="8" height="8" rx="3" fill="#FFFFFF" stroke="#0F1E3E" strokeWidth="1.8" />
      {/* Face */}
      <path
        d="M19 23c0-6 4-10 9-10s9 4 9 10v6c0 5-4 9-9 9s-9-4-9-9v-6z"
        fill="#FFFFFF"
        stroke="#0F1E3E"
        strokeWidth="2"
      />
      {/* Hair */}
      <path
        d="M18 22c0-7 4.5-12 10.5-12 5.5 0 9.5 4 9.5 10 0 1.5-.3 2.5-.8 3.2-2-2.5-4.5-3.7-9.2-3.7-4 0-7.2 1.2-10 3.5z"
        fill={p.hair}
      />
      {/* Eyes & Smile */}
      <circle cx="25" cy="24.5" r="1.3" fill="#0F1E3E" />
      <circle cx="31.5" cy="24.5" r="1.3" fill="#0F1E3E" />
      <path
        d="M25.5 29.5c1.5 1.4 3.8 1.4 5.2 0"
        stroke="#0F1E3E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Coral/Gold Glasses on variant 3 */}
      {variant % 4 === 3 && (
        <g stroke="#FF5A5F" strokeWidth="1.5">
          <circle cx="25" cy="24.5" r="3" />
          <circle cx="31.5" cy="24.5" r="3" />
          <path d="M28 24.5h.5" />
        </g>
      )}
    </svg>
  );
}

const MARKER_PALETTE = [
  { light: '#FF7B80', dark: '#FF6B70' }, // Coral Red
  { light: '#FF8A8E', dark: '#FF5A5F' }, // Theme Red
];

const UNDERLINE_PALETTE = ['#FF5A5F', '#FF5A5F'];

function RedMarkerHighlightDoodle({
  className,
  paletteIndex = 0,
}: {
  className?: string;
  paletteIndex?: number;
}) {
  const tone = MARKER_PALETTE[paletteIndex % MARKER_PALETTE.length];
  return (
    <svg
      viewBox="0 0 120 34"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none absolute -inset-x-1.5 inset-y-0.5 w-[calc(100%+12px)] h-[calc(100%-4px)] z-0',
        className
      )}
    >
      <path
        d="M6 10.5C38 9 82 8.2 114 9.5"
        stroke={tone.light}
        strokeWidth="9.5"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M4 17.5C40 16.2 86 15.8 117 17"
        stroke={tone.dark}
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M9 24.5C42 23.2 78 22.8 111 24"
        stroke={tone.light}
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.68"
      />
    </svg>
  );
}

function CircledHeadingText({
  text,
  enableCircle,
  paletteIndex = 0,
}: {
  text: string;
  enableCircle: boolean;
  paletteIndex?: number;
}) {
  if (!enableCircle) return <>{text}</>;
  const words = text.trim().split(/\s+/);
  const last = words[words.length - 1] ?? '';
  if (words.length < 3 || last.replace(/[^a-zA-Z0-9]/g, '').length < 4) {
    return <>{text}</>;
  }
  const prefix = words.slice(0, -1).join(' ');
  const useOvalCircle = paletteIndex % 2 === 1;
  return (
    <>
      {prefix}{' '}
      <span className="relative inline-block px-1.5">
        <span className="relative z-10">{last}</span>
        {useOvalCircle ? (
          <RedBrushCircleDoodle />
        ) : (
          <RedMarkerHighlightDoodle paletteIndex={paletteIndex} />
        )}
      </span>
    </>
  );
}

interface LessonReaderProps {
  blocks: ContentBlock[];
  summary?: string[];
  references: LessonReference[];
  studyMode?: boolean;
}

interface SectionGroup {
  id: string;
  label: string;
  title?: string;
  items: ContentBlock[];
}

/**
 * Groups consecutive blocks under H2 headings into clean, easy-to-scan cards.
 * H3 subheadings, tables, flow diagrams, notes, and lists stay cleanly inside their parent section card.
 */
function groupContentBlocks(blocks: ContentBlock[]): SectionGroup[] {
  const groups: SectionGroup[] = [];
  let current: SectionGroup | null = null;

  for (const block of blocks) {
    if (block.type === 'heading' && block.level === 2) {
      if (current && current.items.length > 0) {
        groups.push(current);
      }
      current = {
        id: block.id,
        label: block.text.toUpperCase(),
        title: block.text,
        items: [],
      };
    } else if (
      block.type === 'example' ||
      block.type === 'callout' ||
      block.type === 'terminology' ||
      block.type === 'takeaway' ||
      block.type === 'objectives' ||
      (block.type === 'checklist' && !current)
    ) {
      if (current && current.items.length > 0) {
        groups.push(current);
        current = null;
      }
      groups.push({
        id: block.id,
        label: block.type.toUpperCase(),
        items: [block],
      });
    } else {
      if (!current) {
        current = {
          id: block.id,
          label: 'DEFINITION & INTRO',
          items: [],
        };
      }
      current.items.push(block);
    }
  }

  if (current && current.items.length > 0) {
    groups.push(current);
  }

  return groups;
}

const StudyChecklistCard: React.FC<{ title?: string; items: string[] }> = ({
  title = 'Lesson Completion Checklist',
  items,
}) => {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggle = (idx: number) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <Card className="p-5 border-[#C9DDFB] bg-[#F8FBFF]">
      <div className="flex items-center gap-2 text-[#1D6CE0]">
        <ListChecks className="h-4.5 w-4.5 shrink-0" />
        <span className="text-[11px] font-bold uppercase tracking-wider">{title}</span>
      </div>
      <p className="mt-1.5 text-xs text-slate-500">
        Tick each item once you can explain it confidently:
      </p>
      <div className="mt-3 space-y-2">
        {items.map((item, idx) => {
          const isChecked = Boolean(checked[idx]);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggle(idx)}
              className={cn(
                'w-full text-left flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors cursor-pointer',
                isChecked
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border-[#DCE6F2] bg-white text-slate-700 hover:border-[#9CC2F6]'
              )}
            >
              <span
                className={cn(
                  'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border',
                  isChecked
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-300 bg-white'
                )}
              >
                {isChecked && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className={cn('leading-snug', isChecked && 'line-through opacity-80')}>
                <InlineRichText text={item} />
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export const LessonReader: React.FC<LessonReaderProps> = ({
  blocks,
  summary,
  references,
  studyMode = false,
}) => {
  const groups = groupContentBlocks(blocks);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>(() => {
    try {
      const saved = localStorage.getItem('epeex_reader_font_scale');
      if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    } catch {
      // ignore storage errors
    }
    return 'md';
  });

  const handleFontScale = (next: 'sm' | 'md' | 'lg') => {
    setFontScale(next);
    try {
      localStorage.setItem('epeex_reader_font_scale', next);
    } catch {
      // ignore storage errors
    }
  };
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [revisedIds, setRevisedIds] = useState<Record<string, boolean>>({});

  const sectionGroups = groups.filter((g) => Boolean(g.title));
  const revisedCount = sectionGroups.filter((g) => revisedIds[g.id]).length;
  const revisedPct =
    sectionGroups.length > 0
      ? Math.round((revisedCount / sectionGroups.length) * 100)
      : 0;

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRevised = (id: string) => {
    setRevisedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => setCollapsedIds({});
  const collapseAll = () => {
    const next: Record<string, boolean> = {};
    sectionGroups.forEach((g) => {
      next[g.id] = true;
    });
    setCollapsedIds(next);
  };

  const textScaleClass =
    fontScale === 'sm'
      ? 'text-[14.5px] leading-[1.65]'
      : fontScale === 'lg'
        ? 'text-[17px] sm:text-[18px] leading-[1.75]'
        : 'text-[15.5px] sm:text-[16px] leading-[1.7]';

  const renderInnerBlock = (block: ContentBlock) => {
    switch (block.type) {
      case 'heading':
        return (
          <h3
            key={block.id}
            className="pt-2.5 font-display text-base sm:text-[17px] font-bold text-[#B45309] border-t border-slate-100 first:border-t-0 first:pt-0"
          >
            {block.text}
          </h3>
        );

      case 'paragraph':
        return (
          <p key={block.id} className={cn('text-slate-700', textScaleClass)}>
            <InlineRichText text={block.text} />
          </p>
        );

      case 'note': {
        if (isCelebrationNote(block.label, block.text)) {
          return (
            <div
              key={block.id}
              className="relative overflow-hidden rounded-2xl border border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] via-white to-[#ECFDF5] px-5 py-4 text-[14.5px] leading-relaxed text-[#0F1E3E] shadow-xs"
            >
              <CelebrationRaysDoodle className="absolute right-3 top-2 opacity-90" />
              {block.label && (
                <span className="inline-block rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-2">
                  {block.label}
                </span>
              )}
              <div className="pr-10 [&_strong]:bg-[#FEF3C7] [&_strong]:px-1 [&_strong]:py-0.5 [&_strong]:rounded [&_strong]:text-[#92400E]">
                <InlineRichText text={block.text} />
              </div>
            </div>
          );
        }
        if (block.variant === 'amber') {
          return (
            <div
              key={block.id}
              className="relative mt-3 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#78350F]"
            >
              <Quote66Doodle className="absolute -top-3.5 left-4" />
              {block.label && (
                <span className="inline-block rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] mb-1.5">
                  {block.label}
                </span>
              )}
              <div className="[&_strong]:bg-[#FDE68A]/70 [&_strong]:px-1 [&_strong]:rounded [&_strong]:text-[#78350F]">
                <InlineRichText text={block.text} />
              </div>
            </div>
          );
        }
        return (
          <div
            key={block.id}
            className="relative mt-3 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF5A5F] bg-[#F8FAFC] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#0F1E3E]"
          >
            <Quote66Doodle className="absolute -top-3.5 left-4" />
            {block.label && (
              <span className="inline-block rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-1.5">
                {block.label}
              </span>
            )}
            <div className="[&_strong]:bg-[#FFE4E6]/80 [&_strong]:px-1 [&_strong]:rounded [&_strong]:text-[#0F1E3E]">
              <InlineRichText text={block.text} />
            </div>
          </div>
        );
      }

      case 'flow':
        return (
          <div
            key={block.id}
            className="relative overflow-hidden rounded-2xl border border-[#FFD6D8] bg-[#FFF8F8] p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              {block.title ? (
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                  {block.title}
                </p>
              ) : (
                <span />
              )}
              <DashedLoopArrowDoodle className="w-14 h-6 opacity-80" />
            </div>
            {block.steps.length > 4 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {block.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-2xs flex items-start gap-2.5"
                  >
                    <span className="inline-flex h-5 px-2 shrink-0 items-center justify-center rounded-full bg-[#FFF1F1] text-[10px] font-extrabold text-[#FF5A5F] mt-0.5">
                      Step {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#0F1E3E] leading-snug">
                        {step.label}
                      </p>
                      {step.detail && (
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-stretch gap-2">
                {block.steps.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 min-w-0 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-2xs">
                      <span className="inline-flex h-5 px-2 items-center justify-center rounded-full bg-[#FFF1F1] text-[10px] font-extrabold text-[#FF5A5F]">
                        Step {idx + 1}
                      </span>
                      <p className="mt-1.5 font-display text-sm font-bold text-[#0F1E3E]">
                        {step.label}
                      </p>
                      {step.detail && (
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                          {step.detail}
                        </p>
                      )}
                    </div>
                    {idx < block.steps.length - 1 && (
                      <div className="flex items-center justify-center text-[#FF5A5F] shrink-0 py-0.5 sm:px-0.5">
                        <ArrowDown className="h-4 w-4 sm:hidden" />
                        <ArrowRight className="h-4 w-4 hidden sm:block" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        );

      case 'list':
        if (block.style === 'numbered') {
          return (
            <ol key={block.id} className="space-y-2.5">
              {block.items.map((item, idx) => (
                <li
                  key={idx}
                  className={cn(
                    'flex items-start gap-3 text-slate-700 [&_strong]:text-[#B45309] [&_strong]:font-bold',
                    textScaleClass
                  )}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F1] text-xs font-bold text-[#FF5A5F] mt-0.5">
                    {idx + 1}
                  </span>
                  <span><InlineRichText text={item} /></span>
                </li>
              ))}
            </ol>
          );
        }
        return (
          <ul key={block.id} className="space-y-2.5">
            {block.items.map((item, idx) => (
              <li
                key={idx}
                className={cn(
                  'flex items-start gap-2.5 text-slate-700 [&_strong]:text-[#B45309] [&_strong]:font-bold',
                  textScaleClass
                )}
              >
                <SpiralBulletDoodle className="mt-1.5" />
                <span><InlineRichText text={item} /></span>
              </li>
            ))}
          </ul>
        );

      case 'table':
        return (
          <div
            key={block.id}
            className="rounded-xl border border-[#CBEFD9] bg-[#F2FBF6] p-3 sm:p-4 overflow-x-auto"
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#DCFCE7] text-[#14532D]">
                  {block.headers.map((header, idx) => (
                    <th
                      key={idx}
                      className={cn(
                        'px-3.5 py-2 font-bold',
                        idx === 0 && 'rounded-l-lg',
                        idx === block.headers.length - 1 && 'rounded-r-lg'
                      )}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDF3E6]">
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={cn(
                          'px-3.5 py-2.5 text-slate-700',
                          cIdx === 0 && 'font-semibold text-[#0F1E3E]'
                        )}
                      >
                        <InlineRichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'image':
        return (
          <figure key={block.id} className="space-y-2">
            <img
              src={block.url}
              alt={block.alt}
              className="w-full rounded-xl border border-[#DCE6F2] object-cover max-h-80"
            />
            {block.caption && (
              <figcaption className="text-xs text-center text-slate-500">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );

      case 'cards': {
        const showAvatars = block.items.length <= 4;
        return (
          <div key={block.id} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {block.items.map((item, idx) => {
              const isHighlighted = Boolean(item.highlight);
              const semanticIcon = showAvatars
                ? <CartoonAvatarDoodle variant={idx} className="mt-0.5" />
                : pickCardIconByMeaning(item.title, item.description);
              return (
                <div
                  key={idx}
                  className={cn(
                    'relative overflow-hidden rounded-2xl border p-4 sm:p-5 shadow-2xs',
                    isHighlighted
                      ? 'border-2 border-[#FF5A5F] bg-gradient-to-b from-[#FFF1F1] via-white to-white'
                      : 'border-[#E5E7EB] bg-white hover:border-[#FF5A5F]/40'
                  )}
                >
                  <StarCornerTab className="absolute right-3 top-0" />
                  <div className="flex items-start gap-3 pr-10">
                    {semanticIcon}
                    <div className="min-w-0">
                      {item.highlight && (
                        <span className="inline-block rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-1.5">
                          {item.highlight}
                        </span>
                      )}
                      <p className="font-display text-[15px] font-bold text-[#0F1E3E] leading-snug">
                        {item.title.includes(' — ') ? (
                          <>
                            {item.title.split(' — ').map((part, pIdx, arr) => (
                              <React.Fragment key={pIdx}>
                                <span>{part}</span>
                                {pIdx < arr.length - 1 && (
                                  <SmoothArrowDoodle className="inline-block mx-1.5 -mt-0.5" />
                                )}
                              </React.Fragment>
                            ))}
                          </>
                        ) : (
                          item.title
                        )}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    <InlineRichText text={item.description} />
                  </p>
                </div>
              );
            })}
          </div>
        );
      }

      case 'chips':
        return (
          <div key={block.id} className="space-y-2">
            {block.label && (
              <p className="text-xs font-bold text-[#0F1E3E]">{block.label}</p>
            )}
            <div className="flex flex-wrap gap-2">
              {block.items.map((chip, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded-full border border-[#FFD6D8] bg-[#FFF1F1] px-3 py-1 text-xs font-semibold text-[#9F1239]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        );

      case 'compare': {
        const toneMap = {
          green: {
            wrap: 'border-[#BBF7D0] bg-[#F0FDF4]',
            head: 'bg-[#DCFCE7] text-[#166534]',
            divider: 'divide-[#DCFCE7]',
          },
          rose: {
            wrap: 'border-[#FECDD3] bg-[#FFF5F6]',
            head: 'bg-[#FFE4E6] text-[#9F1239]',
            divider: 'divide-[#FFE4E6]',
          },
          blue: {
            wrap: 'border-[#BFDBFE] bg-[#EFF6FF]',
            head: 'bg-[#DBEAFE] text-[#1E3A8A]',
            divider: 'divide-[#DBEAFE]',
          },
        };
        const leftStyle = toneMap[block.leftTone ?? 'green'];
        const rightStyle = toneMap[block.rightTone ?? 'rose'];

        return (
          <div key={block.id} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-1">
            <div
              className={cn(
                'rounded-2xl border overflow-hidden shadow-2xs transition-transform sm:-rotate-[0.6deg] hover:rotate-0',
                leftStyle.wrap
              )}
            >
              <div className={cn('px-3.5 py-2 text-xs font-bold text-center', leftStyle.head)}>
                {block.leftTitle}
              </div>
              <ul className={cn('divide-y', leftStyle.divider)}>
                {block.leftItems.map((item, idx) => (
                  <li key={idx} className="px-3.5 py-2.5 text-xs sm:text-sm text-slate-700">
                    <InlineRichText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={cn(
                'rounded-2xl border overflow-hidden shadow-2xs transition-transform sm:rotate-[0.6deg] hover:rotate-0',
                rightStyle.wrap
              )}
            >
              <div className={cn('px-3.5 py-2 text-xs font-bold text-center', rightStyle.head)}>
                {block.rightTitle}
              </div>
              <ul className={cn('divide-y', rightStyle.divider)}>
                {block.rightItems.map((item, idx) => (
                  <li key={idx} className="px-3.5 py-2.5 text-xs sm:text-sm text-slate-700">
                    <InlineRichText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      }

      case 'formula':
        return (
          <div
            key={block.id}
            className="rounded-2xl border border-[#FFD6D8] bg-[#FAF8F5] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <CurrencySparkDoodle />
                <div>
                  <span className="inline-block rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#BE123C]">
                    {block.label}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs divide-y divide-slate-100 overflow-hidden">
              {block.lines.map((line, idx) => (
                <div
                  key={idx}
                  className={cn(
                    'flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 px-4 py-3 text-xs sm:text-sm',
                    line.tone === 'green' && 'bg-[#FFF8F8]'
                  )}
                >
                  <span className="font-semibold text-[#9F1239] shrink-0">
                    {line.label ?? `Step ${idx + 1}`}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-xs sm:text-[13px] sm:text-right break-words',
                      line.tone === 'green'
                        ? 'font-bold text-[#0F1E3E]'
                        : line.tone === 'blue'
                          ? 'font-semibold text-[#1E293B]'
                          : 'font-medium text-slate-700'
                    )}
                  >
                    {line.expression}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'checklist':
        return <StudyChecklistCard key={block.id} title={block.title} items={block.items} />;

      default:
        return null;
    }
  };

  const fontControl = (
    <div
      className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-[#FAF8F5] p-0.5 text-[11px] font-bold"
      role="group"
      aria-label="Font size"
    >
      {(['sm', 'md', 'lg'] as const).map((sz) => (
        <button
          key={sz}
          type="button"
          onClick={() => handleFontScale(sz)}
          className={cn(
            'px-2.5 py-1 rounded-md transition-colors cursor-pointer',
            fontScale === sz
              ? 'bg-[#FF5A5F] text-white'
              : 'text-slate-600 hover:text-[#111827]'
          )}
          title={
            sz === 'sm' ? 'Small text' : sz === 'md' ? 'Medium text' : 'Large text'
          }
        >
          {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
        </button>
      ))}
    </div>
  );

  return (
    <article className="space-y-4">
      {!studyMode && (
        <div className="flex items-center justify-end gap-2">
          <span className="text-[11px] font-semibold text-slate-500">Text size</span>
          {fontControl}
        </div>
      )}

      {studyMode && sectionGroups.length > 0 && (
        <Card className="p-4 sm:p-5 border-[#E5E7EB] bg-white space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E293B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3 w-3 text-[#FF5A5F]" />
                Smart Study Mode
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {revisedCount} / {sectionGroups.length} parts revised
              </span>
            </div>

            <div className="flex items-center gap-2">
              {fontControl}

              <button
                type="button"
                onClick={
                  Object.values(collapsedIds).some(Boolean) ? expandAll : collapseAll
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#FF5A5F] hover:bg-[#FFF1F1] cursor-pointer"
              >
                <BookOpen className="h-3 w-3" />
                {Object.values(collapsedIds).some(Boolean)
                  ? 'Expand All'
                  : 'Collapse All'}
              </button>
            </div>
          </div>

          <ProgressBar
            value={revisedPct}
            colorClass="bg-emerald-500"
            heightClass="h-1.5"
          />

          {/* Quick Section Jump Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {sectionGroups.map((sec, idx) => {
              const isRev = Boolean(revisedIds[sec.id]);
              const shortLabel = sec.title?.split('—')[0]?.trim() || `Part ${idx + 1}`;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setCollapsedIds((prev) => ({ ...prev, [sec.id]: false }));
                    document
                      .getElementById(sec.id)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={cn(
                    'shrink-0 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                    isRev
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-[#DCE6F2] bg-[#F7FAFE] text-[#0F1E3E] hover:border-[#1D6CE0] hover:text-[#1D6CE0]'
                  )}
                >
                  {isRev && <HandDrawnTickDoodle className="w-4 h-4" />}
                  <span>{shortLabel}</span>
                </button>
              );
            })}
          </div>
        </Card>
      )}

      {groups.map((group, groupIdx) => {
        const single = group.items.length === 1 ? group.items[0] : null;

        if (single?.type === 'objectives') {
          return (
            <Card key={group.id} className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[#0E7490]">
                <Target className="h-4 w-4" />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  Learning Objectives
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {single.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <HandDrawnTickDoodle className="w-5 h-5 mt-0.5" />
                    <span><InlineRichText text={item} /></span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        }

        if (single?.type === 'checklist') {
          return (
            <StudyChecklistCard
              key={group.id}
              title={single.title}
              items={single.items}
            />
          );
        }

        if (single?.type === 'example') {
          return (
            <Card
              key={group.id}
              className="relative overflow-hidden border-2 border-[#FF5A5F]/85 bg-gradient-to-b from-[#FFF1F1]/75 via-white to-white p-5 sm:p-6 shadow-sm"
            >
              <StarCornerTab className="absolute right-4 top-0" />
              <div className="flex items-center gap-2 text-[#FF5A5F] pr-12">
                <Building2 className="h-4 w-4 shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  Real-World Example · {single.company}
                </span>
              </div>
              <div className="mt-2.5 flex items-start gap-3 pr-10">
                <CompanyLogoBadge company={single.company} />
                <div>
                  <h3 className="font-hand text-2xl sm:text-[26px] font-bold text-[#0F1E3E] leading-tight">
                    <InlineRichText text={single.title} />
                  </h3>
                  <BrushUnderlineDoodle color="#FF5A5F" className="w-20" />
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">
                <InlineRichText text={single.text} />
              </p>
              <div className="mt-2 flex items-center justify-between">
                {single.source ? (
                  <p className="text-xs text-slate-400">Source: {single.source}</p>
                ) : (
                  <span />
                )}
                <DashedLoopArrowDoodle className="opacity-75" />
              </div>
            </Card>
          );
        }

        if (single?.type === 'callout') {
          const isLegal = single.variant === 'legal' || single.variant === 'warning';
          const Icon =
            single.variant === 'legal'
              ? Scale
              : single.variant === 'warning'
                ? AlertTriangle
                : single.variant === 'application'
                  ? Compass
                  : Info;

          if (!isLegal) {
            return (
              <div key={group.id} className="relative pt-2 pb-1">
                <PushpinDoodle className="absolute -right-1.5 -top-1.5 z-20" />
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm flex">
                  {/* Notebook punch-hole strip + vertical red margin line */}
                  <div
                    aria-hidden="true"
                    className="flex w-9 sm:w-11 shrink-0 flex-col items-center justify-center gap-3.5 border-r border-[#FF5A5F]/60 bg-[#FAF8F5]/70 py-5"
                  >
                    <span className="h-3 w-3 rounded-full bg-slate-200/80 shadow-inner" />
                    <span className="h-3 w-3 rounded-full bg-slate-200/80 shadow-inner" />
                    <span className="h-3 w-3 rounded-full bg-slate-200/80 shadow-inner" />
                  </div>

                  {/* Task Content */}
                  <div className="min-w-0 flex-1 p-5 sm:p-6 pr-10">
                    <div className="flex items-start gap-2.5">
                      <LightningBoltDoodle className="w-6 h-7 -mt-0.5" />
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#FF5A5F]">
                          {single.title}
                        </span>
                        <BrushUnderlineDoodle color="#FF5A5F" className="w-20" />
                      </div>
                    </div>
                    <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-slate-700">
                      {single.text.split('\n').map((line, lIdx) => {
                        const trimmed = line.trim();
                        if (!trimmed) return <div key={lIdx} className="h-1" />;
                        if (trimmed.startsWith('• ')) {
                          return (
                            <div key={lIdx} className="flex items-start gap-2.5">
                              <SmoothArrowDoodle className="mt-1.5" />
                              <span>
                                <InlineRichText text={trimmed.slice(2)} />
                              </span>
                            </div>
                          );
                        }
                        return (
                          <p key={lIdx}>
                            <InlineRichText text={trimmed} />
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <Card
              key={group.id}
              className="relative overflow-hidden p-5 sm:p-6 border-amber-200 bg-amber-50/70"
            >
              <div className="flex items-start gap-2.5">
                <Icon className="h-4.5 w-4.5 shrink-0 text-amber-800 mt-0.5" />
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-amber-800">
                    {single.title}
                  </span>
                </div>
              </div>
              <div className="mt-3 text-[15px] leading-relaxed text-slate-700 whitespace-pre-line rounded-xl px-4 py-3.5 border-l-4 border-amber-500 bg-white/80">
                <InlineRichText text={single.text} />
              </div>
            </Card>
          );
        }

        if (single?.type === 'terminology') {
          return (
            <Card key={group.id} className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[#0E7490]">
                <BookMarked className="h-4 w-4" />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  Key Terms
                </span>
              </div>
              <dl className="mt-3 divide-y divide-slate-100">
                {single.terms.map((item, idx) => (
                  <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                    <dt className="text-sm font-bold text-[#0F1E3E]">{item.term}</dt>
                    <dd className="mt-0.5 text-sm text-slate-600 leading-relaxed">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          );
        }

        if (single?.type === 'takeaway') {
          if (summary && summary.length > 0) return null;
          return (
            <Card
              key={group.id}
              className="relative overflow-hidden bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white border-none shadow-md"
            >
              <SparkleAccentDoodle className="absolute right-3 top-3 opacity-85" />
              <div className="flex items-start gap-3 pr-10">
                <StarRibbonBadge className="-mt-5 shrink-0" />
                <div>
                  <h2 className="font-hand text-2xl sm:text-[26px] font-bold text-white leading-tight">
                    {single.title ?? 'Lesson Summary & Key Takeaways'}
                  </h2>
                  <BrushUnderlineDoodle color="#FF5A5F" className="w-20" />
                </div>
              </div>
              <ul className="mt-3 divide-y divide-white/15">
                {single.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 py-2.5 first:pt-1 last:pb-0 text-sm leading-relaxed text-slate-100"
                  >
                    <StarPointDoodle className="mt-1" />
                    <span><InlineRichText text={pt} /></span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        }

        const isCollapsed = studyMode && Boolean(collapsedIds[group.id]);
        const isRevised = studyMode && Boolean(revisedIds[group.id]);

        return (
          <Card
            key={group.id}
            id={group.id}
            className={cn(
              'p-5 sm:p-6 space-y-3.5 scroll-mt-20 transition-colors',
              isRevised && 'border-emerald-200 bg-[#FAFFFC]'
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                {group.title ? (
                  <>
                    <h2 className="font-hand text-2xl sm:text-[28px] font-bold text-[#0F1E3E] leading-tight">
                      <CircledHeadingText
                        text={group.title}
                        enableCircle={groupIdx % 2 === 1}
                        paletteIndex={Math.floor(groupIdx / 2)}
                      />
                    </h2>
                    {groupIdx % 2 === 0 && (
                      <BrushUnderlineDoodle
                        color={
                          UNDERLINE_PALETTE[Math.floor(groupIdx / 2) % UNDERLINE_PALETTE.length]
                        }
                      />
                    )}
                  </>
                ) : (
                  <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#0E7490]">
                    {group.label}
                  </span>
                )}
              </div>

              {studyMode && group.title && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleRevised(group.id)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer',
                      isRevised
                        ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
                        : 'border-[#DCE6F2] bg-white text-slate-600 hover:border-[#1D6CE0] hover:text-[#1D6CE0]'
                    )}
                  >
                    <HandDrawnTickDoodle className="w-4 h-4" />
                    <span>{isRevised ? 'Revised' : 'Mark Revised'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCollapse(group.id)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
                    aria-label={isCollapsed ? 'Expand section' : 'Collapse section'}
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-150',
                        isCollapsed && '-rotate-90'
                      )}
                    />
                  </button>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <div className="space-y-3.5">
                {group.items.map((item) => renderInnerBlock(item))}
              </div>
            )}
          </Card>
        );
      })}

      {/* Slate Lesson Summary Card — shown at the end of every lesson */}
      {summary && summary.length > 0 && (
        <Card className="relative overflow-hidden bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white border-none shadow-md">
          <SparkleAccentDoodle className="absolute right-3 top-3 opacity-85" />
          <div className="flex items-start gap-3 pr-10">
            <StarRibbonBadge className="-mt-5 shrink-0" />
            <div>
              <h2 className="font-display text-lg font-extrabold text-white">
                Lesson Summary & Key Takeaways
              </h2>
              <BrushUnderlineDoodle color="#FF5A5F" className="w-20" />
            </div>
          </div>
          <ul className="mt-3 divide-y divide-white/15">
            {summary.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 py-2.5 first:pt-1 last:pb-0 text-sm leading-relaxed text-slate-100"
              >
                <StarPointDoodle className="mt-1" />
                <span><InlineRichText text={point} highlight={false} onDarkSurface /></span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {references.length > 0 && (
        <Card className="p-4 sm:p-5 bg-white">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Further Reading
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {references.map((ref, idx) => (
              <li key={idx}>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1D6CE0] hover:underline"
                >
                  <span>{ref.title}</span>
                  {ref.source && <span className="text-xs text-slate-400">({ref.source})</span>}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </article>
  );
};
