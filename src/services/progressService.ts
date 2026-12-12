import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import type {
  Bookmark,
  Chapter,
  ChapterProgressSummary,
  Lesson,
  Module,
  ModuleProgressSummary,
  UserProgress,
} from '@/types';

const LOCAL_PROGRESS_KEY = 'vp_local_progress_v1';
const LOCAL_BOOKMARKS_KEY = 'vp_local_bookmarks_v1';

function readLocalJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota failures
  }
}

export async function fetchUserProgressAndBookmarks(uid?: string): Promise<{
  progress: UserProgress[];
  bookmarks: Bookmark[];
}> {
  if (!uid || !isFirebaseConfigured || !db) {
    return {
      progress: readLocalJson<UserProgress[]>(LOCAL_PROGRESS_KEY, []),
      bookmarks: readLocalJson<Bookmark[]>(LOCAL_BOOKMARKS_KEY, []),
    };
  }

  const [progSnap, bmSnap] = await Promise.all([
    getDocs(query(collection(db, 'userProgress'), where('uid', '==', uid))),
    getDocs(query(collection(db, 'bookmarks'), where('uid', '==', uid))),
  ]);

  return {
    progress: progSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<UserProgress, 'id'>) })),
    bookmarks: bmSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Bookmark, 'id'>) })),
  };
}

export async function recordLessonOpened(params: {
  uid?: string;
  lesson: Lesson;
  existing?: UserProgress;
}): Promise<UserProgress> {
  const now = new Date().toISOString();
  const uid = params.uid ?? 'local-guest';
  const id = `${uid}_${params.lesson.lessonId}`;

  const nextRecord: UserProgress = {
    id,
    uid,
    lessonId: params.lesson.lessonId,
    moduleId: params.lesson.moduleId,
    chapterId: params.lesson.chapterId,
    completed: params.existing?.completed ?? false,
    ...(params.existing?.completedAt ? { completedAt: params.existing.completedAt } : {}),
    lastOpenedAt: now,
  };

  if (params.uid && isFirebaseConfigured && db) {
    await setDoc(doc(db, 'userProgress', id), nextRecord, { merge: true });
  } else {
    const list = readLocalJson<UserProgress[]>(LOCAL_PROGRESS_KEY, []);
    const filtered = list.filter((p) => p.lessonId !== params.lesson.lessonId);
    writeLocalJson(LOCAL_PROGRESS_KEY, [...filtered, nextRecord]);
  }

  return nextRecord;
}

export async function setLessonCompleted(params: {
  uid?: string;
  lesson: Lesson;
  completed: boolean;
}): Promise<UserProgress> {
  const now = new Date().toISOString();
  const uid = params.uid ?? 'local-guest';
  const id = `${uid}_${params.lesson.lessonId}`;

  const nextRecord: UserProgress = {
    id,
    uid,
    lessonId: params.lesson.lessonId,
    moduleId: params.lesson.moduleId,
    chapterId: params.lesson.chapterId,
    completed: params.completed,
    ...(params.completed ? { completedAt: now } : {}),
    lastOpenedAt: now,
  };

  if (params.uid && isFirebaseConfigured && db) {
    await setDoc(doc(db, 'userProgress', id), nextRecord);
  } else {
    const list = readLocalJson<UserProgress[]>(LOCAL_PROGRESS_KEY, []);
    const filtered = list.filter((p) => p.lessonId !== params.lesson.lessonId);
    writeLocalJson(LOCAL_PROGRESS_KEY, [...filtered, nextRecord]);
  }

  return nextRecord;
}

export async function toggleLessonBookmark(params: {
  uid?: string;
  lessonId: string;
  currentlyBookmarked: boolean;
}): Promise<Bookmark | null> {
  const uid = params.uid ?? 'local-guest';
  const id = `${uid}_${params.lessonId}`;
  const now = new Date().toISOString();

  if (params.currentlyBookmarked) {
    if (params.uid && isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'bookmarks', id));
    } else {
      const list = readLocalJson<Bookmark[]>(LOCAL_BOOKMARKS_KEY, []);
      writeLocalJson(
        LOCAL_BOOKMARKS_KEY,
        list.filter((b) => b.lessonId !== params.lessonId)
      );
    }
    return null;
  }

  const created: Bookmark = {
    id,
    uid,
    lessonId: params.lessonId,
    createdAt: now,
  };

  if (params.uid && isFirebaseConfigured && db) {
    await setDoc(doc(db, 'bookmarks', id), created);
  } else {
    const list = readLocalJson<Bookmark[]>(LOCAL_BOOKMARKS_KEY, []);
    const filtered = list.filter((b) => b.lessonId !== params.lessonId);
    writeLocalJson(LOCAL_BOOKMARKS_KEY, [...filtered, created]);
  }

  return created;
}

export function computeModuleProgress(
  modules: Module[],
  lessons: Lesson[],
  progress: UserProgress[]
): Record<string, ModuleProgressSummary> {
  // Deduplicate completed lessonIds so a lesson is never counted twice
  const completedSet = new Set(progress.filter((p) => p.completed).map((p) => p.lessonId));
  const summary: Record<string, ModuleProgressSummary> = {};

  for (const mod of modules) {
    const modLessons = lessons.filter((l) => l.moduleId === mod.moduleId);
    const totalLessons = modLessons.length;
    const completedLessons = modLessons.filter((l) => completedSet.has(l.lessonId)).length;
    const percentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    let status: ModuleProgressSummary['status'] = 'Not Started';
    if (totalLessons > 0 && completedLessons >= totalLessons) {
      status = 'Completed';
    } else if (completedLessons > 0) {
      status = 'In Progress';
    }

    summary[mod.moduleId] = {
      moduleId: mod.moduleId,
      totalLessons,
      completedLessons,
      percentage,
      status,
    };
  }

  return summary;
}

export function computeChapterProgress(
  chapters: Chapter[],
  lessons: Lesson[],
  progress: UserProgress[]
): Record<string, ChapterProgressSummary> {
  const completedSet = new Set(progress.filter((p) => p.completed).map((p) => p.lessonId));
  const summary: Record<string, ChapterProgressSummary> = {};

  for (const chap of chapters) {
    const chapLessons = lessons.filter((l) => l.chapterId === chap.chapterId);
    const totalLessons = chapLessons.length;
    const completedLessons = chapLessons.filter((l) => completedSet.has(l.lessonId)).length;
    const percentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    summary[chap.chapterId] = {
      chapterId: chap.chapterId,
      totalLessons,
      completedLessons,
      percentage,
    };
  }

  return summary;
}
