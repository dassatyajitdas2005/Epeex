import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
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
