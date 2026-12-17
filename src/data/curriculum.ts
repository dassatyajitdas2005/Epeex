import type { AppSettings, Chapter, Lesson, Module } from '@/types';
import { slugify } from '@/lib/utils';
import {
  MODULE_01_LESSON_01,
  MODULE_01_LESSON_02,
  MODULE_01_SMART_REVISION,
} from './lessons/module01';
import {
  MODULE_02_LESSON_01,
  MODULE_02_LESSON_02,
  MODULE_02_SMART_REVISION,
} from './lessons/module02';
import {
  MODULE_03_LESSON_01,
  MODULE_03_LESSON_02,
  MODULE_03_SMART_REVISION,
} from './lessons/module03';
import {
  MODULE_04_LESSON_01,
  MODULE_04_LESSON_02,
  MODULE_04_SMART_REVISION,
} from './lessons/module04';
import {
  MODULE_05_LESSON_01,
  MODULE_05_LESSON_02,
  MODULE_05_SMART_REVISION,
} from './lessons/module05';
import {
  MODULE_06_LESSON_01,
  MODULE_06_LESSON_02,
  MODULE_06_SMART_REVISION,
} from './lessons/module06';
import {
  MODULE_07_LESSON_01,
  MODULE_07_LESSON_02,
  MODULE_07_SMART_REVISION,
} from './lessons/module07';
import {
  MODULE_08_LESSON_01,
  MODULE_08_LESSON_02,
  MODULE_08_SMART_REVISION,
} from './lessons/module08';
import {
  MODULE_09_LESSON_01,
  MODULE_09_LESSON_02,
  MODULE_09_SMART_REVISION,
} from './lessons/module09';
import {
  MODULE_10_LESSON_01,
  MODULE_10_LESSON_02,
  MODULE_10_SMART_REVISION,
} from './lessons/module10';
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
import { MODULE_16_LESSON_01 } from './lessons/module16';
import { MODULES_24 } from './modules24';

const LESSON_OVERRIDES: Record<string, Partial<Lesson>> = {
  'les-01-01': MODULE_01_LESSON_01,
  'les-01-02': MODULE_01_LESSON_02,
  'les-01-03': MODULE_01_SMART_REVISION,
  'les-02-01': MODULE_02_LESSON_01,
  'les-02-02': MODULE_02_LESSON_02,
  'les-02-03': MODULE_02_SMART_REVISION,
  'les-03-01': MODULE_03_LESSON_01,
  'les-03-02': MODULE_03_LESSON_02,
  'les-03-03': MODULE_03_SMART_REVISION,
  'les-04-01': MODULE_04_LESSON_01,
  'les-04-02': MODULE_04_LESSON_02,
  'les-04-03': MODULE_04_SMART_REVISION,
  'les-05-01': MODULE_05_LESSON_01,
  'les-05-02': MODULE_05_LESSON_02,
  'les-05-03': MODULE_05_SMART_REVISION,
  'les-06-01': MODULE_06_LESSON_01,
  'les-06-02': MODULE_06_LESSON_02,
  'les-06-03': MODULE_06_SMART_REVISION,
  'les-07-01': MODULE_07_LESSON_01,
  'les-07-02': MODULE_07_LESSON_02,
  'les-07-03': MODULE_07_SMART_REVISION,
  'les-08-01': MODULE_08_LESSON_01,
  'les-08-02': MODULE_08_LESSON_02,
  'les-08-03': MODULE_08_SMART_REVISION,
  'les-09-01': MODULE_09_LESSON_01,
  'les-09-02': MODULE_09_LESSON_02,
  'les-09-03': MODULE_09_SMART_REVISION,
  'les-10-01': MODULE_10_LESSON_01,
  'les-10-02': MODULE_10_LESSON_02,
  'les-10-03': MODULE_10_SMART_REVISION,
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
};

const NOW = '2026-01-15T00:00:00.000Z';

const SECTION_TEMPLATES: Array<{ order: 1 | 2 | 3; suffix: string; title: string }> = [
  { order: 1, suffix: '01', title: 'Lesson 01' },
  { order: 2, suffix: '02', title: 'Lesson 02' },
  { order: 3, suffix: '03', title: 'Smart Revision' },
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
      title: override?.title ?? sec.title,
      slug: slugify(`${mod.moduleId}-${override?.title ?? sec.title}`),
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
