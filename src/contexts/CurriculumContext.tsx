import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DEFAULT_APP_SETTINGS } from '@/data/curriculum';
import { getFriendlyErrorMessage } from '@/lib/utils';
import { fetchCurriculumSnapshot } from '@/services/curriculumService';
import {
  computeChapterProgress,
  computeModuleProgress,
  fetchUserProgressAndBookmarks,
  recordLessonOpened,
  setLessonCompleted,
  toggleLessonBookmark,
} from '@/services/progressService';
import type {
  AppSettings,
  Bookmark,
  Chapter,
  ChapterProgressSummary,
  Lesson,
  Module,
  ModuleProgressSummary,
  UserProgress,
} from '@/types';
import { useAuth } from './AuthContext';

interface CurriculumContextValue {
  modules: Module[];
  chapters: Chapter[];
  lessons: Lesson[];
  settings: AppSettings;
  dataSource: 'firestore' | 'local-fallback';
  isFirestoreSeeded: boolean;
  progress: UserProgress[];
  bookmarks: Bookmark[];
  moduleProgress: Record<string, ModuleProgressSummary>;
  chapterProgress: Record<string, ChapterProgressSummary>;
  completedLessonIds: Set<string>;
  bookmarkedLessonIds: Set<string>;
  overallProgress: {
    completedLessons: number;
    totalLessons: number;
    completedModules: number;
    totalModules: number;
    percentage: number;
  };
  loading: boolean;
  error: string | null;
  canAccessLesson: (lesson: Lesson) => boolean;
  refreshCurriculum: (includeDrafts?: boolean) => Promise<void>;
  markLessonOpened: (lesson: Lesson) => Promise<void>;
  toggleLessonCompletion: (lesson: Lesson, nextCompleted?: boolean) => Promise<void>;
  toggleBookmark: (lessonId: string) => Promise<void>;
}

const CurriculumContext = createContext<CurriculumContextValue | null>(null);

export const CurriculumProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { firebaseUser, effectiveRole } = useAuth();
  const queryClient = useQueryClient();
  const isAdmin = effectiveRole === 'admin';
  const uidKey = firebaseUser?.uid ?? 'guest';

  const curriculumQuery = useQuery({
    queryKey: ['curriculum', isAdmin],
    queryFn: () => fetchCurriculumSnapshot(isAdmin),
  });

  const userProgressQuery = useQuery({
    queryKey: ['user-progress', uidKey],
    queryFn: () => fetchUserProgressAndBookmarks(firebaseUser?.uid),
  });

  const modules = curriculumQuery.data?.modules ?? [];
  const chapters = curriculumQuery.data?.chapters ?? [];
  const lessons = curriculumQuery.data?.lessons ?? [];
  const settings = curriculumQuery.data?.settings ?? DEFAULT_APP_SETTINGS;
  const dataSource = curriculumQuery.data?.source ?? 'local-fallback';
  const isFirestoreSeeded = curriculumQuery.data?.isFirestoreSeeded ?? false;
  const progress = userProgressQuery.data?.progress ?? [];
  const bookmarks = userProgressQuery.data?.bookmarks ?? [];
  const loading = curriculumQuery.isLoading;
  const error = curriculumQuery.error
    ? getFriendlyErrorMessage(
        curriculumQuery.error,
        'Unable to load curriculum. Please check your connection.'
      )
    : null;

  const refreshCurriculum = useCallback(
    async (includeDrafts = isAdmin) => {
      await queryClient.invalidateQueries({ queryKey: ['curriculum', includeDrafts] });
    },
    [isAdmin, queryClient]
  );

  const publishedModules = useMemo(
    () => modules.filter((m) => m.status === 'published'),
    [modules]
  );
  const publishedLessons = useMemo(
    () => lessons.filter((l) => l.status === 'published'),
    [lessons]
  );

  const moduleProgress = useMemo(
    () => computeModuleProgress(publishedModules, publishedLessons, progress),
    [publishedModules, publishedLessons, progress]
  );

  const chapterProgress = useMemo(
    () => computeChapterProgress(chapters, publishedLessons, progress),
    [chapters, publishedLessons, progress]
  );

  const completedLessonIds = useMemo(() => {
    const validLessonIds = new Set(publishedLessons.map((l) => l.lessonId));
    return new Set(
      progress
        .filter((p) => p.completed && validLessonIds.has(p.lessonId))
        .map((p) => p.lessonId)
    );
  }, [progress, publishedLessons]);

  const bookmarkedLessonIds = useMemo(
    () => new Set(bookmarks.map((b) => b.lessonId)),
    [bookmarks]
  );

  const overallProgress = useMemo(() => {
    const totalLessons = publishedLessons.length;
    const completedLessons = completedLessonIds.size;
    const totalModules = publishedModules.length;
    const completedModules = publishedModules.filter(
      (m) => moduleProgress[m.moduleId]?.status === 'Completed'
    ).length;
    const percentage =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return {
      completedLessons,
      totalLessons,
      completedModules,
      totalModules,
      percentage,
    };
  }, [publishedLessons.length, completedLessonIds.size, publishedModules, moduleProgress]);

  const canAccessLesson = useCallback(
    (lesson: Lesson) => {
      if (effectiveRole === 'admin' || effectiveRole === 'pro') return true;
      if (effectiveRole === 'visitor') return false;
      const parentModule = modules.find((m) => m.moduleId === lesson.moduleId);
      if (parentModule && parentModule.order <= settings.accessRules.freeModuleLimit) {
        return true;
      }
      return false;
    },
    [effectiveRole, modules, settings.accessRules.freeModuleLimit]
  );

  const markLessonOpened = useCallback(
    async (lesson: Lesson) => {
      const existing = progress.find((p) => p.lessonId === lesson.lessonId);
      const updated = await recordLessonOpened({
        uid: firebaseUser?.uid,
        lesson,
        existing,
      });
      queryClient.setQueryData<{ progress: UserProgress[]; bookmarks: Bookmark[] }>(
        ['user-progress', uidKey],
        (prev) => ({
          progress: [
            ...(prev?.progress ?? []).filter((p) => p.lessonId !== lesson.lessonId),
            updated,
          ],
          bookmarks: prev?.bookmarks ?? [],
        })
      );
    },
    [firebaseUser?.uid, progress, queryClient, uidKey]
  );

  const toggleLessonCompletion = useCallback(
    async (lesson: Lesson, nextCompleted?: boolean) => {
      const current = completedLessonIds.has(lesson.lessonId);
      const targetState = nextCompleted ?? !current;
      const updated = await setLessonCompleted({
        uid: firebaseUser?.uid,
        lesson,
        completed: targetState,
      });
      queryClient.setQueryData<{ progress: UserProgress[]; bookmarks: Bookmark[] }>(
        ['user-progress', uidKey],
        (prev) => ({
          progress: [
            ...(prev?.progress ?? []).filter((p) => p.lessonId !== lesson.lessonId),
            updated,
          ],
          bookmarks: prev?.bookmarks ?? [],
        })
      );
    },
    [completedLessonIds, firebaseUser?.uid, queryClient, uidKey]
  );

  const toggleBookmark = useCallback(
    async (lessonId: string) => {
      const currentlyBookmarked = bookmarkedLessonIds.has(lessonId);
      const result = await toggleLessonBookmark({
        uid: firebaseUser?.uid,
        lessonId,
        currentlyBookmarked,
      });
      queryClient.setQueryData<{ progress: UserProgress[]; bookmarks: Bookmark[] }>(
        ['user-progress', uidKey],
        (prev) => ({
          progress: prev?.progress ?? [],
          bookmarks: result
            ? [...(prev?.bookmarks ?? []).filter((b) => b.lessonId !== lessonId), result]
            : (prev?.bookmarks ?? []).filter((b) => b.lessonId !== lessonId),
        })
      );
    },
    [bookmarkedLessonIds, firebaseUser?.uid, queryClient, uidKey]
  );

  return (
    <CurriculumContext.Provider
      value={{
        modules,
        chapters,
        lessons,
        settings,
        dataSource,
        isFirestoreSeeded,
        progress,
        bookmarks,
        moduleProgress,
        chapterProgress,
        completedLessonIds,
        bookmarkedLessonIds,
        overallProgress,
        loading,
        error,
        canAccessLesson,
        refreshCurriculum,
        markLessonOpened,
        toggleLessonCompletion,
        toggleBookmark,
      }}
    >
      {children}
    </CurriculumContext.Provider>
  );
};

export function useCurriculum() {
  const ctx = useContext(CurriculumContext);
  if (!ctx) throw new Error('useCurriculum must be used within CurriculumProvider');
  return ctx;
}
