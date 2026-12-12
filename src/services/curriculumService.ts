import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import {
  DEFAULT_APP_SETTINGS,
  INITIAL_CHAPTERS,
  INITIAL_LESSONS,
  INITIAL_MODULES,
} from '@/data/curriculum';
import type { AppSettings, Chapter, Lesson, Module } from '@/types';

export interface CurriculumSnapshot {
  modules: Module[];
  chapters: Chapter[];
  lessons: Lesson[];
  settings: AppSettings;
  source: 'firestore' | 'local-fallback';
  isFirestoreSeeded: boolean;
}

export async function fetchCurriculumSnapshot(includeDrafts = false): Promise<CurriculumSnapshot> {
  if (!isFirebaseConfigured || !db) {
    return {
      modules: INITIAL_MODULES.filter((m) => includeDrafts || m.status === 'published'),
      chapters: INITIAL_CHAPTERS.filter((c) => includeDrafts || c.status === 'published'),
      lessons: INITIAL_LESSONS.filter((l) => includeDrafts || l.status === 'published'),
      settings: DEFAULT_APP_SETTINGS,
      source: 'local-fallback',
      isFirestoreSeeded: false,
    };
  }

  try {
    const [modSnap, chapSnap, lesSnap, settingsSnap] = await Promise.all([
      getDocs(query(collection(db, 'modules'), orderBy('order', 'asc'))),
      getDocs(query(collection(db, 'chapters'), orderBy('order', 'asc'))),
      getDocs(query(collection(db, 'lessons'), orderBy('order', 'asc'))),
      getDoc(doc(db, 'appSettings', 'global')),
    ]);

    const settings = settingsSnap.exists()
      ? (settingsSnap.data() as AppSettings)
      : DEFAULT_APP_SETTINGS;

    if (modSnap.empty) {
      // Firestore is connected but curriculum has not been seeded yet
      return {
        modules: INITIAL_MODULES.filter((m) => includeDrafts || m.status === 'published'),
        chapters: INITIAL_CHAPTERS.filter((c) => includeDrafts || c.status === 'published'),
        lessons: INITIAL_LESSONS.filter((l) => includeDrafts || l.status === 'published'),
        settings,
        source: 'local-fallback',
        isFirestoreSeeded: false,
      };
    }

    const modules = modSnap.docs
      .map((d) => d.data() as Module)
      .filter((m) => includeDrafts || m.status === 'published');
    const chapters = chapSnap.docs
      .map((d) => d.data() as Chapter)
      .filter((c) => includeDrafts || c.status === 'published');
    const lessons = lesSnap.docs
      .map((d) => d.data() as Lesson)
      .filter((l) => includeDrafts || l.status === 'published');

    return {
      modules,
      chapters,
      lessons,
      settings,
      source: 'firestore',
      isFirestoreSeeded: true,
    };
  } catch (error) {
    console.warn('Firestore curriculum fetch fell back due to permissions or network:', error);
    return {
      modules: INITIAL_MODULES.filter((m) => includeDrafts || m.status === 'published'),
      chapters: INITIAL_CHAPTERS.filter((c) => includeDrafts || c.status === 'published'),
      lessons: INITIAL_LESSONS.filter((l) => includeDrafts || l.status === 'published'),
      settings: DEFAULT_APP_SETTINGS,
      source: 'local-fallback',
      isFirestoreSeeded: false,
    };
  }
}

function assertDb() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured. Add VITE_FIREBASE_* keys to write changes to Firestore.');
  }
  return db;
}

export async function seedCurriculumToFirestore(): Promise<void> {
  const firestore = assertDb();
  const batch = writeBatch(firestore);

  for (const mod of INITIAL_MODULES) {
    batch.set(doc(firestore, 'modules', mod.moduleId), mod);
  }
  for (const chap of INITIAL_CHAPTERS) {
    batch.set(doc(firestore, 'chapters', chap.chapterId), chap);
  }
  for (const les of INITIAL_LESSONS) {
    batch.set(doc(firestore, 'lessons', les.lessonId), les);
  }
  batch.set(doc(firestore, 'appSettings', 'global'), DEFAULT_APP_SETTINGS);

  await batch.commit();
}

export async function saveModule(mod: Module): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'modules', mod.moduleId), {
    ...mod,
    updatedAt: new Date().toISOString(),
  });
}

export async function removeModule(moduleId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'modules', moduleId));
}

export async function saveChapter(chapter: Chapter): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'chapters', chapter.chapterId), chapter);
}

export async function removeChapter(chapterId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'chapters', chapterId));
}

export async function saveLesson(lesson: Lesson): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'lessons', lesson.lessonId), {
    ...lesson,
    updatedAt: new Date().toISOString(),
  });
}

export async function removeLesson(lessonId: string): Promise<void> {
  const firestore = assertDb();
  await deleteDoc(doc(firestore, 'lessons', lessonId));
}

export async function reorderEntities(
  collectionName: 'modules' | 'chapters' | 'lessons',
  orderedIds: string[]
): Promise<void> {
  const firestore = assertDb();
  const batch = writeBatch(firestore);
  orderedIds.forEach((id, index) => {
    batch.update(doc(firestore, collectionName, id), { order: index + 1 });
  });
  await batch.commit();
}

export async function saveAppSettings(settings: AppSettings): Promise<void> {
  const firestore = assertDb();
  await setDoc(doc(firestore, 'appSettings', 'global'), settings);
}
