import type { Module, WeekRange } from '@/types';
import { slugify } from '@/lib/utils';

const NOW = '2026-01-15T00:00:00.000Z';

function makeModule(
  order: number,
  title: string,
  weekGroup: WeekRange,
  accessTier: 'free' | 'pro'
): Module {
  return {
    moduleId: `mod-${String(order).padStart(2, '0')}`,
    title,
    slug: slugify(title),
    description: `Module ${order} (${weekGroup}) — structured lessons for ${title} will be added here.`,
    order,
    level: order <= 8 ? 'Discover' : order <= 16 ? 'Build' : 'Scale',
    weekGroup,
    status: 'published',
    objectives: [],
    estimatedDuration: 'Week ' + Math.ceil(order / 2),
    accentColor: 'blue',
    accessTier,
    createdAt: NOW,
    updatedAt: NOW,
  };
}

export const MODULES_24: Module[] = [
  // WEEKS 1 - 4 (Modules 01 - 08)
  makeModule(1, 'Overview of a Business?', 'Weeks 1 - 4', 'free'),
  makeModule(2, 'Company & Structures', 'Weeks 1 - 4', 'free'),
  makeModule(3, 'Vision, Mission, Goals, Strategy & Culture', 'Weeks 1 - 4', 'pro'),
  makeModule(4, 'Innovation & Product Development', 'Weeks 1 - 4', 'pro'),
  makeModule(5, 'Manufacturing & Quality', 'Weeks 1 - 4', 'pro'),
  makeModule(6, 'Finance & Accounting', 'Weeks 1 - 4', 'pro'),
  makeModule(7, 'Leadership & Human Resources', 'Weeks 1 - 4', 'pro'),
  makeModule(8, 'Environment, Society & Governance', 'Weeks 1 - 4', 'pro'),

  // WEEKS 5 - 8 (Modules 09 - 16)
  makeModule(9, 'Market Research', 'Weeks 5 - 8', 'pro'),
  makeModule(10, 'Customers & Segments', 'Weeks 5 - 8', 'pro'),
  makeModule(11, 'Values Based Marketing', 'Weeks 5 - 8', 'pro'),
  makeModule(12, 'Marketing Communication', 'Weeks 5 - 8', 'pro'),
  makeModule(13, 'Sales Channels & Distribution', 'Weeks 5 - 8', 'pro'),
  makeModule(14, 'B2B & B2C Sales', 'Weeks 5 - 8', 'pro'),
  makeModule(15, 'Customer Service Management', 'Weeks 5 - 8', 'pro'),
  makeModule(16, 'Supply Chain & Logistics', 'Weeks 5 - 8', 'pro'),

  // WEEKS 9 - 12 (Modules 17 - 24)
  makeModule(17, 'Business Risk & Management', 'Weeks 9 - 12', 'pro'),
  makeModule(18, 'Business Information & Management', 'Weeks 9 - 12', 'pro'),
  makeModule(19, 'Business Types & Models', 'Weeks 9 - 12', 'pro'),
  makeModule(20, 'Social Business Development', 'Weeks 9 - 12', 'pro'),
  makeModule(21, 'Starting Up a New Technology Venture', 'Weeks 9 - 12', 'pro'),
  makeModule(22, 'Starting Up a New Social Venture', 'Weeks 9 - 12', 'pro'),
  makeModule(23, 'Business Case Discussion', 'Weeks 9 - 12', 'pro'),
  makeModule(24, 'Course Recap & Wrap Up', 'Weeks 9 - 12', 'pro'),
];
