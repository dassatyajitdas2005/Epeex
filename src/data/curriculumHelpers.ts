import type {
  AccessTier,
  AccentColor,
  Chapter,
  ContentBlock,
  DifficultyLevel,
  JourneyStage,
  Lesson,
  LessonReference,
  Module,
  QuizQuestion,
} from '@/types';
import { slugify } from '@/lib/utils';

const NOW = '2026-01-15T00:00:00.000Z';

export interface StructuredLessonInput {
  lessonId: string;
  moduleId: string;
  chapterId: string;
  title: string;
  description: string;
  readingTime: number;
  order: number;
  accessTier: AccessTier;
  introduction: string;
  objectives: string[];
  mainConcept: string;
  detailedExplanation: string[];
  howItWorksTitle?: string;
  howItWorksSteps: string[];
  example: {
    company: string;
    title: string;
    text: string;
    source?: string;
  };
  practicalApplication: string;
  terminology: { term: string; definition: string }[];
  takeaways: string[];
  summary?: string[];
  quiz?: QuizQuestion[];
  legalNote?: string;
  references: LessonReference[];
}

function defaultDifficultyFromOrder(order: number): DifficultyLevel {
  if (order <= 4) return 'Beginner';
  if (order <= 8) return 'Intermediate';
  if (order <= 12) return 'Advanced';
  return 'Expert';
}

export function createModule(params: {
  moduleId: string;
  title: string;
  description: string;
  order: number;
  level: JourneyStage;
  difficultyLevel?: DifficultyLevel;
  objectives: string[];
  estimatedDuration: string;
  accentColor: AccentColor;
  accessTier: AccessTier;
}): Module {
  return {
    ...params,
    difficultyLevel: params.difficultyLevel ?? defaultDifficultyFromOrder(params.order),
    slug: slugify(params.title),
    status: 'published',
    createdAt: NOW,
    updatedAt: NOW,
  };
}

export function createChapter(params: {
  chapterId: string;
  moduleId: string;
  title: string;
  description: string;
  order: number;
}): Chapter {
  return {
    ...params,
    status: 'published',
  };
}

export function createStructuredLesson(input: StructuredLessonInput): Lesson {
  const idPrefix = input.lessonId;
  const blocks: ContentBlock[] = [
    {
      id: `${idPrefix}-intro`,
      type: 'paragraph',
      text: input.introduction,
    },
    {
      id: `${idPrefix}-concept-h`,
      type: 'heading',
      level: 2,
      text: 'Main Concept',
    },
    {
      id: `${idPrefix}-concept-p`,
      type: 'paragraph',
      text: input.mainConcept,
    },
    {
      id: `${idPrefix}-detail-h`,
      type: 'heading',
      level: 2,
      text: 'Simple Explanation',
    },
    ...input.detailedExplanation.map((text, idx): ContentBlock => ({
      id: `${idPrefix}-detail-p-${idx}`,
      type: 'paragraph',
      text,
    })),
    {
      id: `${idPrefix}-ex`,
      type: 'example',
      company: input.example.company,
      title: input.example.title,
      text: input.example.text,
      source: input.example.source,
    },
    {
      id: `${idPrefix}-app`,
      type: 'callout',
      variant: 'application',
      title: 'Practical Application',
      text: input.practicalApplication,
    },
    {
      id: `${idPrefix}-how-h`,
      type: 'heading',
      level: 2,
      text: input.howItWorksTitle ?? 'Important Points',
    },
    {
      id: `${idPrefix}-how-list`,
      type: 'list',
      style: 'numbered',
      items: input.howItWorksSteps,
    },
  ];

  if (input.legalNote) {
    blocks.push({
      id: `${idPrefix}-legal`,
      type: 'callout',
      variant: 'legal',
      title: 'Regulatory Verification Notice (India)',
      text: input.legalNote,
    });
  }

  blocks.push({
    id: `${idPrefix}-terms`,
    type: 'terminology',
    terms: input.terminology,
  });

  const summaryPoints =
    input.summary && input.summary.length > 0 ? input.summary : input.takeaways;
  const quizQuestions = input.quiz ?? [];

  return {
    lessonId: input.lessonId,
    moduleId: input.moduleId,
    chapterId: input.chapterId,
    title: input.title,
    slug: slugify(input.title),
    description: input.description,
    contentBlocks: blocks,
    summary: summaryPoints,
    quiz: quizQuestions,
    readingTime: input.readingTime,
    order: input.order,
    status: 'published',
    accessTier: input.accessTier,
    references: input.references,
    createdAt: NOW,
    updatedAt: NOW,
  };
}
