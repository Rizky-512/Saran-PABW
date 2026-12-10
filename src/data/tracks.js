import { ALL_FE1_LESSONS, FE1_MODULES } from './fe1Curriculum.js';
import { FE1_LESSON_EXERCISES } from './fe1Exercises.js';
import { FE1_EXAM_BANK, FE1_EXAM_TOPICS } from './fe1ExamBank.js';

import { ALL_FE2_LESSONS, FE2_MODULES } from './fe2Curriculum.js';
import { FE2_LESSON_EXERCISES } from './fe2Exercises.js';
import { FE2_EXAM_BANK, FE2_EXAM_TOPICS } from './fe2ExamBank.js';

import { ALL_LESSONS, MODULES } from './curriculum.js';
import { LESSON_EXERCISES } from './lessonExercises.js';
import { EXAM_BANK, EXAM_TOPICS } from './examBank.js';

import { ALL_PHP_LESSONS, PHP_MODULES, PHP_UPCOMING_MODULES } from './phpCurriculum.js';
import { PHP_LESSON_EXERCISES } from './phpExercises.js';
import { PHP_EXAM_BANK, PHP_EXAM_TOPICS } from './phpExamBank.js';

export const TRACK_LIST = [
  {
    id: 'cpmk1a',
    shortCode: 'CPMK 1A',
    tabCode: 'Blok 1 · P2–P6',
    name: 'Front-End: HTML5, CSS & Responsif',
    headline: 'Fondasi Web, HTML5 Semantik, CSS Token, Flexbox/Grid, dan Responsif.',
    summary:
      'Materi CPMK 1 Blok 1 (Pertemuan 2–6, persiapan ujian P7). Tiap bab dibagi kartu ringkas KISS, praktek kode/susun langkah, dan ujian bab otomatis.',
    defaultLab: 'frontend_layout',
    timedMinutes: 20,
    modules: FE1_MODULES,
    lessons: ALL_FE1_LESSONS,
    exercises: FE1_LESSON_EXERCISES,
    examBank: FE1_EXAM_BANK,
    examTopics: FE1_EXAM_TOPICS,
    upcoming: [],
  },
  {
    id: 'cpmk1b',
    shortCode: 'CPMK 1B',
    tabCode: 'Blok 2 · P8–P12',
    name: 'Front-End: JS Modern, DOM, Async & Vue',
    headline: 'JavaScript ES6+, DOM & Event, Async/fetch, State Tunggal, dan Vite/Vue.',
    summary:
      'Materi CPMK 1 Blok 2 (Pertemuan 8–12, persiapan ujian P13). Latih map/filter/find, Event Delegation, fetch() + respons.ok, localStorage aman, hingga komponen Vue.',
    defaultLab: 'js_console_lab',
    timedMinutes: 20,
    modules: FE2_MODULES,
    lessons: ALL_FE2_LESSONS,
    exercises: FE2_LESSON_EXERCISES,
    examBank: FE2_EXAM_BANK,
    examTopics: FE2_EXAM_TOPICS,
    upcoming: [],
  },
  {
    id: 'cpmk3',
    shortCode: 'CPMK 3',
    tabCode: 'Database · P19–P21',
    name: 'Database: ERD, Normalisasi & SQL',
    headline: 'Belajar Database dari nol: ERD Crow’s Foot, Normalisasi, hingga SQL.',
    summary:
      'Materi CPMK 3 (Pertemuan 19–21, persiapan ujian P22). Semua query SQL & DDL dijalankan langsung di browser dengan engine SQLite WebAssembly.',
    defaultLab: 'crowsfoot',
    timedMinutes: 25,
    modules: MODULES,
    lessons: ALL_LESSONS,
    exercises: LESSON_EXERCISES,
    examBank: EXAM_BANK,
    examTopics: EXAM_TOPICS,
    upcoming: [],
  },
  {
    id: 'cpmk4',
    shortCode: 'CPMK 4',
    tabCode: 'Backend · P23–P25',
    name: 'PHP Modern, Keamanan & PDO CRUD',
    headline: 'PHP Modern, Form & Keamanan Web, hingga Koneksi MySQL (PDO) & CRUD.',
    summary:
      'Materi CPMK 4 (Pertemuan 23–25). Mulai dari PHP 8 (strict_types, match), form & sesi, OWASP 2025 & CSRF, hingga koneksi PDO, CRUD prepared statement, dan pemisahan lapisan.',
    defaultLab: 'php_runner',
    timedMinutes: 25,
    modules: PHP_MODULES,
    lessons: ALL_PHP_LESSONS,
    exercises: PHP_LESSON_EXERCISES,
    examBank: PHP_EXAM_BANK,
    examTopics: PHP_EXAM_TOPICS,
    upcoming: PHP_UPCOMING_MODULES,
  },
];

export const TRACKS_BY_ID = Object.fromEntries(TRACK_LIST.map((t) => [t.id, t]));

export function getTrackForLessonId(lessonId) {
  for (const t of TRACK_LIST) {
    if (t.lessons.some((l) => l.id === lessonId)) return t.id;
  }
  return 'cpmk1a';
}

export function getTrackForLabId(labId) {
  if (labId === 'frontend_layout' || labId === 'html_css_sandbox') return 'cpmk1a';
  if (labId === 'js_console_lab' || labId === 'dom_state_lab') return 'cpmk1b';
  if (labId === 'php_runner' || labId === 'php_security' || labId === 'pdo_crud') return 'cpmk4';
  return 'cpmk3';
}
