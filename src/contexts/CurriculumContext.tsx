import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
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
  const [modules, setModules] = useState<Module[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS);
  const [dataSource, setDataSource] = useState<'firestore' | 'local-fallback'>('local-fallback');
  const [isFirestoreSeeded, setIsFirestoreSeeded] = useState(false);
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = effectiveRole === 'admin';

  const refreshCurriculum = useCallback(
    async (includeDrafts = isAdmin) => {
      setLoading(true);
      setError(null);
      try {
        const snapshot = await fetchCurriculumSnapshot(includeDrafts);
        setModules(snapshot.modules);
        setChapters(snapshot.chapters);
        setLessons(snapshot.lessons);
        setSettings(snapshot.settings);
        setDataSource(snapshot.source);
        setIsFirestoreSeeded(snapshot.isFirestoreSeeded);
      } catch (err) {
        setError(getFriendlyErrorMessage(err, 'Unable to load curriculum. Please check your connection.'));
      } finally {
        setLoading(false);
      }
    },
    [isAdmin]
  );

  const refreshUserState = useCallback(async () => {
    try {
      const data = await fetchUserProgressAndBookmarks(firebaseUser?.uid);
      setProgress(data.progress);
      setBookmarks(data.bookmarks);
    } catch (err) {
      console.error('Failed to fetch user progress:', err);
    }
  }, [firebaseUser?.uid]);

  useEffect(() => {
    void refreshCurriculum(isAdmin);
  }, [refreshCurriculum, isAdmin]);

  useEffect(() => {
    void refreshUserState();
  }, [refreshUserState]);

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
      setProgress((prev) => [
        ...prev.filter((p) => p.lessonId !== lesson.lessonId),
        updated,
      ]);
    },
    [firebaseUser?.uid, progress]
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
      setProgress((prev) => [
        ...prev.filter((p) => p.lessonId !== lesson.lessonId),
        updated,
      ]);
    },
    [completedLessonIds, firebaseUser?.uid]
  );

  const toggleBookmark = useCallback(
    async (lessonId: string) => {
      const currentlyBookmarked = bookmarkedLessonIds.has(lessonId);
      const result = await toggleLessonBookmark({
        uid: firebaseUser?.uid,
        lessonId,
        currentlyBookmarked,
      });
      if (result) {
        setBookmarks((prev) => [
          ...prev.filter((b) => b.lessonId !== lessonId),
          result,
        ]);
      } else {
        setBookmarks((prev) => prev.filter((b) => b.lessonId !== lessonId));
      }
    },
    [bookmarkedLessonIds, firebaseUser?.uid]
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
