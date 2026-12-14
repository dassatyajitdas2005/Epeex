import type { AppSettings, Chapter, Lesson, Module } from '@/types';
import { MODULE_01_CHAPTERS, MODULE_01_LESSONS } from './lessons/module01';
import { MODULE_02_CHAPTERS, MODULE_02_LESSONS } from './lessons/module02';
import { MODULE_03_CHAPTERS, MODULE_03_LESSONS } from './lessons/module03';
import { MODULES_24 } from './modules24';

export const INITIAL_MODULES: Module[] = [...MODULES_24].sort((a, b) => a.order - b.order);

export const INITIAL_CHAPTERS: Chapter[] = [
  ...MODULE_01_CHAPTERS,
  ...MODULE_02_CHAPTERS,
  ...MODULE_03_CHAPTERS,
].sort((a, b) => a.order - b.order);

export const INITIAL_LESSONS: Lesson[] = [
  ...MODULE_01_LESSONS,
  ...MODULE_02_LESSONS,
  ...MODULE_03_LESSONS,
].sort((a, b) => a.order - b.order);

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
