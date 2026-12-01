import { Lesson } from '../types';
import { INITIAL_LESSONS } from '../data/sampleLessons';
import { fetchDbLessons, fetchDbLessonById, deleteDbLesson } from './api';

const DB_NAME = 'drishti_educational_db';
const DB_VERSION = 1;
const STORE_NAME = 'lessons';
const DELETED_IDS_KEY = 'vaayana_deleted_lesson_ids';

function getDeletedLessonIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(DELETED_IDS_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function addDeletedLessonId(id: string): void {
  if (typeof window === 'undefined' || !id) return;
  try {
    const set = getDeletedLessonIds();
    set.add(id);
    localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(Array.from(set)));
  } catch {}
}

function removeDeletedLessonId(id: string): void {
  if (typeof window === 'undefined' || !id) return;
  try {
    const set = getDeletedLessonIds();
    if (set.delete(id)) {
      localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(Array.from(set)));
    }
  } catch {}
}

function clearDeletedLessonIds(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(DELETED_IDS_KEY);
  } catch {}
}

/**
 * Detects whether a lesson or chapter corresponds to deprecated/unwanted legacy entries:
 * - 'Part 2: English'
 * - 'CNR Interactive...'
 * - '04 English Reader'
 */
export function isUnwantedChapter(lesson?: Partial<Lesson> | { id?: string; titleEn?: string; titleMl?: string; chapter?: string; subject?: string } | null): boolean {
  if (!lesson) return true;
  const signature = `${lesson.id || ''} ${lesson.titleEn || ''} ${lesson.titleMl || ''} ${lesson.chapter || ''}`.toLowerCase();
  
  // Unwanted legacy chapters/placeholders
  if (signature.includes('part 2') || signature.includes('part 2: english') || signature.includes('part 2 - english')) return true;
  if (signature.includes('cnr interactive') || signature.includes('cnr')) return true;
  if (signature.includes('04 english reader') || signature.includes('04_english reader')) return true;
  
  // Specific legacy IDs & synthetic test-suite lesson IDs that must not appear in catalogues
  const legacyIds = [
    'lesson-f6cd3799', 'lesson-10e22c9c', 'lesson-6aa2afdb',
    'lesson-audit-actual', 'chap-audit-actual', 'chap-1e00f8e7e7',
    'scert-std4-maths-fractions', 'scert-std4-evs-wings-of-life', 'scert-std4-evs-water-cycle',
    'lesson-dd1033fe', 'lesson-9a58b6a9', 'lesson-1e86bfb0', 'lesson-d5997e7d', 'lesson-be322a49',
    'lesson-f605055a', 'lesson-f73a3413', 'lesson-8c43cfa0', 'lesson-6598ad4b', 'lesson-f196c19f',
    'lesson-c44d9528', 'lesson-04ab23bf', 'lesson-4aace019', 'lesson-383eb9b8', 'lesson-1db0281f',
    'lesson-cc71a0e1', 'lesson-55c059ad', 'lesson-68bfc80f', 'lesson-8f0d2f3f', 'lesson-f0b4a1a0',
    'lesson-cab72f0b', 'lesson-0a6225a5', 'lesson-b0755039', 'lesson-27443c27', 'lesson-95921088',
    'lesson-32ac3b8f', 'lesson-29b9d11c', 'lesson-40539df5', 'lesson-c5fe0572', 'lesson-6b78aeb2',
    'lesson-cb82f9b2'
  ];
  if (lesson.id && legacyIds.some(lid => lesson.id!.toLowerCase().includes(lid))) return true;

  return false;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported by this browser. Offline local storage is disabled.'));
      return;
    }

    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('subject', 'subject', { unique: false });
          store.createIndex('grade', 'grade', { unique: false });
          store.createIndex('createdAt', 'createdAt', { unique: false });
        }
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(new Error(`Failed to open IndexedDB: ${request.error?.message || 'Unknown database error'}`));
      };

      request.onblocked = () => {
        console.warn('IndexedDB database upgrade blocked. Please close other open tabs of DRISHTI.');
      };
    } catch (err: any) {
      reject(new Error(`IndexedDB initialization exception: ${err.message || err}`));
    }
  });
}

/**
 * Initializes DB and seeds default SCERT lessons if store is empty.
 */
export async function initializeStorage(): Promise<void> {
  try {
    const db = await openDatabase();
    const count = await new Promise<number>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });

    // If store already has lessons, don't overwrite user modifications, but ensure missing initial lessons exist
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    // Purge non-mathematics lessons and deprecated records
    try {
      store.delete('scert-std4-maths-fractions');
      store.delete('scert-std4-evs-wings-of-life');
      store.delete('scert-std4-english-turnip');
      store.delete('scert-std4-evs-water-cycle');

      // Explicitly purge unwanted legacy chapter entries
      store.delete('lesson-f6cd3799');
      store.delete('lesson-f6cd3799-v1');
      store.delete('lesson-10e22c9c');
      store.delete('lesson-10e22c9c-v1');
      store.delete('lesson-6aa2afdb');
      store.delete('lesson-6aa2afdb-v1');
      store.delete('lesson-6aa2afdb-v2');
      store.delete('lesson-audit-actual');
      store.delete('chap-audit-actual');
      store.delete('chap-1e00f8e7e7');
    } catch (_) {}

    // Clean out any stored record in IndexedDB that matches unwanted chapter criteria
    try {
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = (e) => {
        const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
        if (cursor) {
          if (isUnwantedChapter(cursor.value)) {
            cursor.delete();
          }
          cursor.continue();
        }
      };
    } catch (_) {}
    
    const deletedIds = getDeletedLessonIds();

    if (count === 0) {
      for (const lesson of INITIAL_LESSONS) {
        if (!isUnwantedChapter(lesson) && !deletedIds.has(lesson.id)) {
          store.put(lesson);
        }
      }
    } else {
      // Check and seed only missing canonical sample lessons (unless explicitly deleted by teacher)
      for (const lesson of INITIAL_LESSONS) {
        if (!isUnwantedChapter(lesson) && !deletedIds.has(lesson.id)) {
          const checkReq = store.get(lesson.id);
          checkReq.onsuccess = () => {
            if (!checkReq.result) {
              store.put(lesson);
            }
          };
        }
      }
    }

    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.error('Failed to initialize IndexedDB:', err);
  }
}

/**
 * Retrieves all saved lessons from authoritative backend SQLite and local IndexedDB.
 */
export async function getAllLessons(): Promise<Lesson[]> {
  const lessonMap = new Map<string, Lesson>();

  // 1. Fetch from authoritative SQLite backend first
  try {
    const dbList = await fetchDbLessons();
    if (Array.isArray(dbList)) {
      dbList.forEach(l => {
        if (l && l.id && !isUnwantedChapter(l)) lessonMap.set(l.id, l);
      });
    }
  } catch (err) {
    console.warn('Backend SQLite read failed, falling back to local store:', err);
  }

  // 2. Fetch from IndexedDB and supplement
  try {
    await initializeStorage();
    const db = await openDatabase();
    const localLessons = await new Promise<Lesson[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.getAll();
      request.onsuccess = () => resolve((request.result as Lesson[]) || []);
      request.onerror = () => reject(request.error);
    });

    localLessons.forEach(l => {
      if (l && l.id && !isUnwantedChapter(l)) {
        const existing = lessonMap.get(l.id);
        if (!existing) {
          lessonMap.set(l.id, l);
        } else {
          const existingTime = existing.updatedAt ? Date.parse(existing.updatedAt) : 0;
          const localTime = l.updatedAt ? Date.parse(l.updatedAt) : 0;
          if ((l.version || 1) > (existing.version || 1) || localTime > existingTime) {
            lessonMap.set(l.id, l);
          }
        }
      }
    });
  } catch (err) {
    console.warn('IndexedDB read error:', err);
  }

  // 3. Fallback to initial lessons if empty
  if (lessonMap.size === 0) {
    const deletedIds = getDeletedLessonIds();
    INITIAL_LESSONS.forEach(l => {
      if (!isUnwantedChapter(l) && !deletedIds.has(l.id)) lessonMap.set(l.id, l);
    });
  }

  // Active Class 4 curriculum subjects (Mathematics, Environmental Studies & English)
  return Array.from(lessonMap.values())
    .filter(l => !isUnwantedChapter(l))
    .filter(l => l.subject === 'Mathematics' || l.subject === 'Environmental Studies' || l.subject === 'English');
}

/**
 * Retrieves a single lesson by ID from backend SQLite first, then IndexedDB.
 */
export async function getLessonById(id: string): Promise<Lesson | undefined> {
  if (!id || isUnwantedChapter({ id }) || getDeletedLessonIds().has(id)) return undefined;

  let dbLesson: Lesson | null = null;
  let localLesson: Lesson | undefined = undefined;

  // 1. Check authoritative backend SQLite
  try {
    dbLesson = await fetchDbLessonById(id);
  } catch (err) {
    console.warn('Backend lesson fetch error, checking IndexedDB:', err);
  }

  // 2. Check local IndexedDB
  try {
    await initializeStorage();
    const db = await openDatabase();
    localLesson = await new Promise<Lesson | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('IndexedDB lesson fetch error:', err);
  }

  if (dbLesson && !isUnwantedChapter(dbLesson)) {
    if (localLesson && !isUnwantedChapter(localLesson)) {
      const dbTime = dbLesson.updatedAt ? Date.parse(dbLesson.updatedAt) : 0;
      const localTime = localLesson.updatedAt ? Date.parse(localLesson.updatedAt) : 0;
      if ((localLesson.version || 1) > (dbLesson.version || 1) || localTime > dbTime) {
        return localLesson;
      }
    }
    try {
      await saveLesson(dbLesson);
    } catch (_) {}
    return dbLesson;
  }

  if (localLesson && !isUnwantedChapter(localLesson)) {
    return localLesson;
  }

  // 3. Fallback to initial lessons
  const fallback = INITIAL_LESSONS.find(l => l.id === id);
  if (fallback && !isUnwantedChapter(fallback)) {
    return fallback;
  }
  return undefined;
}

/**
 * Saves or updates a lesson in IndexedDB.
 */
export async function saveLesson(lesson: Lesson): Promise<void> {
  if (!lesson || !lesson.id || !lesson.titleEn) {
    throw new Error('Cannot save invalid lesson: Lesson must have an ID and a title.');
  }

  removeDeletedLessonId(lesson.id);

  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const updated = {
        ...lesson,
        updatedAt: new Date().toISOString()
      };
      const req = store.put(updated);

      req.onsuccess = () => resolve();
      req.onerror = () => {
        reject(new Error(`Failed to save lesson: ${req.error?.message || 'Storage error'}`));
      };
    });
  } catch (err: any) {
    throw new Error(`Local storage failed: ${err.message || 'Unknown database error'}`);
  }
}

/**
 * Deletes a lesson by ID from both SQLite backend and IndexedDB.
 */
export async function deleteLesson(id: string): Promise<void> {
  addDeletedLessonId(id);

  // 1. Delete from SQLite backend
  try {
    await deleteDbLesson(id);
  } catch (err) {
    console.warn(`Failed to delete lesson ${id} from SQLite:`, err);
  }

  // 2. Delete from local IndexedDB
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(new Error(`Failed to delete lesson from IndexedDB: ${req.error?.message}`));
    });
  } catch (err) {
    console.warn('IndexedDB delete error:', err);
  }
}

/**
 * Resets local lessons back to the default SCERT sample pack.
 */
export async function resetLessonsToDefault(): Promise<void> {
  clearDeletedLessonIds();
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.clear();
    for (const item of INITIAL_LESSONS) {
      store.put(item);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(new Error(`Failed to reset default lessons: ${tx.error?.message}`));
  });
}

/**
 * Exports a single lesson as formatted JSON string.
 */
export function exportLessonToJson(lesson: Lesson): string {
  return JSON.stringify(lesson, null, 2);
}

/**
 * Exports all lessons as a bundled DRISHTI JSON string.
 */
export function exportAllLessonsToJson(lessons: Lesson[]): string {
  const bundle = {
    app: 'DRISHTI',
    version: '1.1.0',
    exportedAt: new Date().toISOString(),
    lessonCount: lessons.length,
    lessons
  };
  return JSON.stringify(bundle, null, 2);
}

/**
 * Imports lessons from a JSON string with schema and integrity validation.
 */
export async function importLessonsFromJson(jsonString: string): Promise<{ importedCount: number; errors: string[] }> {
  if (!jsonString || !jsonString.trim()) {
    throw new Error('Empty file content. Please select a valid JSON backup file.');
  }

  let parsed: any;
  try {
    parsed = JSON.parse(jsonString);
  } catch (err: any) {
    throw new Error(`Corrupted JSON format: ${err.message}`);
  }

  // Handle both individual lesson objects, raw array of lessons, and DRISHTI bundles
  let rawLessons: any[] = [];
  if (Array.isArray(parsed)) {
    rawLessons = parsed;
  } else if (parsed && Array.isArray(parsed.lessons)) {
    rawLessons = parsed.lessons;
  } else if (parsed && typeof parsed === 'object') {
    rawLessons = [parsed];
  } else {
    throw new Error('Unsupported JSON format. Expected a DRISHTI lesson or bundle.');
  }

  const errors: string[] = [];
  let importedCount = 0;

  for (let i = 0; i < rawLessons.length; i++) {
    const item = rawLessons[i];
    
    // Validate minimal lesson schema
    if (!item.id || typeof item.id !== 'string') {
      errors.push(`Lesson #${i + 1} skipped: Missing valid string ID.`);
      continue;
    }
    if (!item.titleEn && !item.titleMl) {
      errors.push(`Lesson #${i + 1} (${item.id}) skipped: Missing lesson title.`);
      continue;
    }
    const hasSlides = Array.isArray(item.slides) && item.slides.length > 0;
    const hasSections = Array.isArray(item.readingSections) && item.readingSections.length > 0;
    if (!hasSlides && !hasSections) {
      errors.push(`Lesson #${i + 1} (${item.id}) skipped: Lesson must contain at least one slide or reading section.`);
      continue;
    }

    // Ensure safe defaults for optional fields while preserving activity modules
    const validatedLesson: Lesson = {
      id: item.id,
      chapterId: item.chapterId || item.id,
      titleEn: item.titleEn || item.titleMl || 'Untitled Lesson',
      titleMl: item.titleMl || item.titleEn || 'പാഠം',
      subject: item.subject || 'General',
      grade: item.grade || 'Class 4',
      unit: item.unit,
      lessonNumber: item.lessonNumber,
      lessonType: item.lessonType,
      author: item.author,
      chapter: item.chapter || item.titleEn || 'Chapter',
      readingSections: hasSections ? item.readingSections : undefined,
      languagePreference: item.languagePreference || 'bilingual',
      descriptionEn: item.descriptionEn || '',
      descriptionMl: item.descriptionMl || '',
      learningObjectivesEn: Array.isArray(item.learningObjectivesEn) ? item.learningObjectivesEn : [],
      learningObjectivesMl: Array.isArray(item.learningObjectivesMl) ? item.learningObjectivesMl : [],
      concepts: Array.isArray(item.concepts) ? item.concepts : [],
      vocabulary: Array.isArray(item.vocabulary) ? item.vocabulary : [],
      durationMinutes: typeof item.durationMinutes === 'number' ? item.durationMinutes : 20,
      slides: Array.isArray(item.slides) ? item.slides : [],
      activities: Array.isArray(item.activities) ? item.activities : [],
      quiz: Array.isArray(item.quiz) ? item.quiz : [],
      tags: Array.isArray(item.tags) ? item.tags : ['Imported'],
      sourceTextSnippet: item.sourceTextSnippet || '',
      sourceAccuracyConfidence: item.sourceAccuracyConfidence || 'high',
      sourceWarnings: Array.isArray(item.sourceWarnings) ? item.sourceWarnings : [],
      generatedBy: item.generatedBy || 'template',
      version: item.version || 1,
      approvalStatus: item.approvalStatus || 'approved',
      createdAt: item.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isCustom: true
    };

    try {
      await saveLesson(validatedLesson);
      importedCount++;
    } catch (saveErr: any) {
      errors.push(`Error saving ${validatedLesson.titleEn}: ${saveErr.message}`);
    }
  }

  if (importedCount === 0 && errors.length > 0) {
    throw new Error(`Failed to import lessons:\n${errors.join('\n')}`);
  }

  return { importedCount, errors };
}
