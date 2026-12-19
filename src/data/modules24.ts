import type { Module, WeekRange } from '@/types';
import { slugify } from '@/lib/utils';

const NOW = '2026-01-15T00:00:00.000Z';

function getWeekDuration(order: number): string {
  const week = Math.ceil(order / 2);
  return `Week ${week}`;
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
  // MONTH 1 (Weeks 1–4) — Foundation & Business Creation (Modules 01–08 · 2 modules/week)
  makeModule(1, 'Entrepreneurial Mindset', 'Month 1 · Foundation & Business Creation', 'free'),
  makeModule(2, 'Business Fundamentals', 'Month 1 · Foundation & Business Creation', 'free'),
  makeModule(3, 'Opportunity Discovery', 'Month 1 · Foundation & Business Creation', 'pro'),
  makeModule(4, 'Creative Innovation', 'Month 1 · Foundation & Business Creation', 'pro'),
  makeModule(5, 'Market Intelligence', 'Month 1 · Foundation & Business Creation', 'pro'),
  makeModule(6, 'Customer Discovery', 'Month 1 · Foundation & Business Creation', 'pro'),
  makeModule(7, 'Business Models', 'Month 1 · Foundation & Business Creation', 'pro'),
  makeModule(8, 'Lean Business Design', 'Month 1 · Foundation & Business Creation', 'pro'),

  // MONTH 2 (Weeks 5–8) — Product, Strategy, Growth & Operations (Modules 09–16 · 2 modules/week)
  makeModule(9, 'Product Development', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),
  makeModule(10, 'Competitive Strategy', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),
  makeModule(11, 'Strategic Management', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),
  makeModule(12, 'Marketing & Branding', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),
  makeModule(13, 'Sales & Acquisition', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),
  makeModule(14, 'Financial Intelligence', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),
  makeModule(15, 'Financial Management', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),
  makeModule(16, 'Operations Management', 'Month 2 · Product, Strategy, Growth & Operations', 'pro'),

  // MONTH 3 (Weeks 9–12) — Management, Technology & Scaling (Modules 17–24 · 2 modules/week)
  makeModule(17, 'Business Law & Compliance', 'Month 3 · Management, Technology & Scaling', 'pro'),
  makeModule(18, 'Leadership & People', 'Month 3 · Management, Technology & Scaling', 'pro'),
  makeModule(19, 'Business Communication', 'Month 3 · Management, Technology & Scaling', 'pro'),
  makeModule(20, 'Digital Transformation', 'Month 3 · Management, Technology & Scaling', 'pro'),
  makeModule(21, 'Business Analytics', 'Month 3 · Management, Technology & Scaling', 'pro'),
  makeModule(22, 'Risk & Resilience', 'Month 3 · Management, Technology & Scaling', 'pro'),
  makeModule(23, 'Business Expansion', 'Month 3 · Management, Technology & Scaling', 'pro'),
  makeModule(24, 'Governance & Sustainability', 'Month 3 · Management, Technology & Scaling', 'pro'),
];
