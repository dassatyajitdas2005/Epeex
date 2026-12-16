import type { Module, WeekRange } from '@/types';
import { slugify } from '@/lib/utils';

const NOW = '2026-01-15T00:00:00.000Z';

function getWeekDuration(order: number): string {
  if (order <= 4) return 'Week 1–2';
  if (order <= 8) return 'Week 3–4';
  if (order <= 12) return 'Week 5–6';
  if (order <= 16) return 'Week 7–8';
  if (order <= 20) return 'Week 9–10';
  return 'Week 11–12';
}

function getWeekGroup(order: number): WeekRange {
  if (order <= 8) return 'Weeks 1 - 4';
  if (order <= 16) return 'Weeks 5 - 8';
  return 'Weeks 9 - 12';
}

function makeModule(
  order: number,
  title: string,
  phase: string,
  accessTier: 'free' | 'pro'
): Module {
  const weekGroup = getWeekGroup(order);
  const weekDuration = getWeekDuration(order);

  return {
    moduleId: `mod-${String(order).padStart(2, '0')}`,
    title,
    slug: slugify(title),
    description: `${phase} · ${weekDuration}`,
    order,
    level: order <= 8 ? 'Discover' : order <= 16 ? 'Build' : 'Scale',
    phase,
    weekGroup,
    status: 'published',
    objectives: [],
    estimatedDuration: weekDuration,
    accentColor: 'blue',
    accessTier,
    createdAt: NOW,
    updatedAt: NOW,
  };
}

export const MODULES_24: Module[] = [
  // PHASE 01 — Entrepreneurial Foundation (Modules 01–04 | Week 1–2)
  makeModule(1, 'Entrepreneurial Mindset', 'Phase 01 · Entrepreneurial Foundation', 'free'),
  makeModule(2, 'Business Fundamentals', 'Phase 01 · Entrepreneurial Foundation', 'free'),
  makeModule(3, 'Opportunity Discovery', 'Phase 01 · Entrepreneurial Foundation', 'pro'),
  makeModule(4, 'Creative Innovation', 'Phase 01 · Entrepreneurial Foundation', 'pro'),

  // PHASE 02 — Business Building (Modules 05–10 | Week 3–6)
  makeModule(5, 'Market Intelligence', 'Phase 02 · Business Building', 'pro'),
  makeModule(6, 'Customer Discovery', 'Phase 02 · Business Building', 'pro'),
  makeModule(7, 'Business Models', 'Phase 02 · Business Building', 'pro'),
  makeModule(8, 'Lean Business Design', 'Phase 02 · Business Building', 'pro'),
  makeModule(9, 'Product Development', 'Phase 02 · Business Building', 'pro'),
  makeModule(10, 'Competitive Strategy', 'Phase 02 · Business Building', 'pro'),

  // PHASE 03 — Business Management (Modules 11–17 | Week 5–10)
  makeModule(11, 'Strategic Management', 'Phase 03 · Business Management', 'pro'),
  makeModule(12, 'Marketing & Branding', 'Phase 03 · Business Management', 'pro'),
  makeModule(13, 'Sales & Acquisition', 'Phase 03 · Business Management', 'pro'),
  makeModule(14, 'Financial Intelligence', 'Phase 03 · Business Management', 'pro'),
  makeModule(15, 'Financial Management', 'Phase 03 · Business Management', 'pro'),
  makeModule(16, 'Operations Management', 'Phase 03 · Business Management', 'pro'),
  makeModule(17, 'Business Law & Compliance', 'Phase 03 · Business Management', 'pro'),

  // PHASE 04 — Leadership & Growth (Modules 18–24 | Week 9–12)
  makeModule(18, 'Leadership & People', 'Phase 04 · Leadership & Growth', 'pro'),
  makeModule(19, 'Business Communication', 'Phase 04 · Leadership & Growth', 'pro'),
  makeModule(20, 'Digital Transformation', 'Phase 04 · Leadership & Growth', 'pro'),
  makeModule(21, 'Business Analytics', 'Phase 04 · Leadership & Growth', 'pro'),
  makeModule(22, 'Risk & Resilience', 'Phase 04 · Leadership & Growth', 'pro'),
  makeModule(23, 'Business Expansion', 'Phase 04 · Leadership & Growth', 'pro'),
  makeModule(24, 'Governance & Sustainability', 'Phase 04 · Leadership & Growth', 'pro'),
];
