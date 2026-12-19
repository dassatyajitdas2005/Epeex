import type { AppSettings, Chapter, Lesson, Module } from '@/types';
import { slugify } from '@/lib/utils';
import { MODULE_01_CONTENT } from './lessons/module01';
import { MODULE_02_CONTENT } from './lessons/module02';
import { MODULE_03_CONTENT } from './lessons/module03';
import { MODULE_04_CONTENT } from './lessons/module04';
import { MODULE_05_CONTENT } from './lessons/module05';
import { MODULE_06_CONTENT } from './lessons/module06';
import { MODULE_07_CONTENT } from './lessons/module07';
import { MODULE_08_CONTENT } from './lessons/module08';
import { MODULE_09_CONTENT } from './lessons/module09';
import { MODULE_10_CONTENT } from './lessons/module10';
import {
  MODULE_11_LESSON_01,
  MODULE_11_LESSON_02,
  MODULE_11_SMART_REVISION,
} from './lessons/module11';
import {
  MODULE_12_LESSON_01,
  MODULE_12_LESSON_02,
  MODULE_12_SMART_REVISION,
} from './lessons/module12';
import {
  MODULE_13_LESSON_01,
  MODULE_13_LESSON_02,
  MODULE_13_SMART_REVISION,
} from './lessons/module13';
import {
  MODULE_14_LESSON_01,
  MODULE_14_LESSON_02,
  MODULE_14_SMART_REVISION,
} from './lessons/module14';
import {
  MODULE_15_LESSON_01,
  MODULE_15_LESSON_02,
  MODULE_15_SMART_REVISION,
} from './lessons/module15';
import {
  MODULE_16_LESSON_01,
  MODULE_16_LESSON_02,
  MODULE_16_SMART_REVISION,
} from './lessons/module16';
import { MODULE_17_LESSON_01 } from './lessons/module17';
import { MODULES_24 } from './modules24';

const LESSON_OVERRIDES: Record<string, Partial<Lesson>> = {
  'les-01-01': MODULE_01_CONTENT,
  'les-02-01': MODULE_02_CONTENT,
  'les-03-01': MODULE_03_CONTENT,
  'les-04-01': MODULE_04_CONTENT,
  'les-05-01': MODULE_05_CONTENT,
  'les-06-01': MODULE_06_CONTENT,
  'les-07-01': MODULE_07_CONTENT,
  'les-08-01': MODULE_08_CONTENT,
  'les-09-01': MODULE_09_CONTENT,
  'les-10-01': MODULE_10_CONTENT,
  'les-11-01': MODULE_11_LESSON_01,
  'les-11-02': MODULE_11_LESSON_02,
  'les-11-03': MODULE_11_SMART_REVISION,
  'les-12-01': MODULE_12_LESSON_01,
  'les-12-02': MODULE_12_LESSON_02,
  'les-12-03': MODULE_12_SMART_REVISION,
  'les-13-01': MODULE_13_LESSON_01,
  'les-13-02': MODULE_13_LESSON_02,
  'les-13-03': MODULE_13_SMART_REVISION,
  'les-14-01': MODULE_14_LESSON_01,
  'les-14-02': MODULE_14_LESSON_02,
  'les-14-03': MODULE_14_SMART_REVISION,
  'les-15-01': MODULE_15_LESSON_01,
  'les-15-02': MODULE_15_LESSON_02,
  'les-15-03': MODULE_15_SMART_REVISION,
  'les-16-01': MODULE_16_LESSON_01,
  'les-16-02': MODULE_16_LESSON_02,
  'les-16-03': MODULE_16_SMART_REVISION,
  'les-17-01': MODULE_17_LESSON_01,
};

const NOW = '2026-01-15T00:00:00.000Z';

const SECTION_TEMPLATES: Array<{ order: 1; suffix: string }> = [
  { order: 1, suffix: '01' },
];

export const INITIAL_MODULES: Module[] = [...MODULES_24].sort((a, b) => a.order - b.order);

export const INITIAL_CHAPTERS: Chapter[] = INITIAL_MODULES.map((mod) => ({
  chapterId: `ch-${String(mod.order).padStart(2, '0')}-01`,
  moduleId: mod.moduleId,
  title: mod.title,
  description: mod.description,
  order: 1,
  status: 'published',
}));

export const INITIAL_LESSONS: Lesson[] = INITIAL_MODULES.flatMap((mod) => {
  const pad = String(mod.order).padStart(2, '0');
  const chapterId = `ch-${pad}-01`;

  return SECTION_TEMPLATES.map((sec) => {
    const lessonId = `les-${pad}-${sec.suffix}`;
    const override = LESSON_OVERRIDES[lessonId];
    return {
      lessonId,
      moduleId: mod.moduleId,
      chapterId,
      title: override?.title ?? mod.title,
      slug: slugify(`${mod.moduleId}-${override?.title ?? mod.title}`),
      description: override?.description ?? '',
      readingTime: override?.readingTime ?? 0,
      order: sec.order,
      status: 'published',
      accessTier: mod.accessTier,
      contentBlocks: override?.contentBlocks ?? [],
      summary: override?.summary ?? [],
      quiz: override?.quiz ?? [],
      references: override?.references ?? [],
      createdAt: NOW,
      updatedAt: NOW,
    };
  });
});

export const DEFAULT_APP_SETTINGS: AppSettings = {
  pricing: {
    monthlyPriceInr: 89,
    currency: 'INR',
    razorpayPlanId: '',
    recurringEnabled: false,
  },
  accessRules: {
    // Pre-launch: all 24 modules unlocked. Change back to 2 at final launch to lock Modules 3-24 for Pro.
    freeModuleLimit: 24,
    requireAuthForLessons: false,
  },
  platformConfiguration: {
    brandName: 'Epeex',
    tagline: 'Learn to Build. Build to Grow.',
    supportEmail: 'support@epeex.app',
    maintenanceMode: false,
    indiaLegalDisclaimer:
      'Legal, tax, and compliance modules are educational overviews only. Always verify current rules against official Indian government portals (MCA, GST, IP India, Income Tax India) and consult a qualified CA, CS, or advocate.',
  },
};
