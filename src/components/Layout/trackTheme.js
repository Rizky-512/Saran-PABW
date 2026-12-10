import {
  Blocks,
  BookMarked,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  LayoutGrid,
  Lock,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Workflow,
} from 'lucide-react';

/**
 * Pure presentation styling map per CPMK Track and Module.
 * Keeps all core data files completely untouched!
 */
export const TRACK_VISUALS = {
  cpmk1a: {
    accent: '#3B5B9D', // Slate Blue
    accentSoft: 'rgba(59, 91, 157, 0.11)',
    accentDarkText: '#93B4F8',
    eyebrow: 'Track Front-End · Blok 1',
    icon: LayoutGrid,
  },
  cpmk1b: {
    accent: '#0F7E86', // Teal
    accentSoft: 'rgba(15, 126, 134, 0.11)',
    accentDarkText: '#5EEAD4',
    eyebrow: 'Track JavaScript & SPA · Blok 2',
    icon: Braces,
  },
  cpmk3: {
    accent: '#4F46E5', // Indigo
    accentSoft: 'rgba(79, 70, 229, 0.11)',
    accentDarkText: '#A5B4FC',
    eyebrow: 'Track Database · CPMK 3',
    icon: Database,
  },
  cpmk4: {
    accent: '#059669', // Emerald
    accentSoft: 'rgba(5, 150, 105, 0.11)',
    accentDarkText: '#6EE7B7',
    eyebrow: 'Track Backend & Security · CPMK 4',
    icon: ShieldCheck,
  },
};

export const MODULE_VISUALS = {
  // CPMK 1 Blok 1 (P2-P6)
  p2: { accent: '#3B5B9D', icon: Globe, label: 'Modul P2' },
  p3: { accent: '#2E6F95', icon: FileCode2, label: 'Modul P3' },
  p4: { accent: '#4F46E5', icon: Palette, label: 'Modul P4' },
  p5: { accent: '#0F7E86', icon: LayoutGrid, label: 'Modul P5' },
  p6: { accent: '#059669', icon: Smartphone, label: 'Modul P6' },

  // CPMK 1 Blok 2 (P8-P12)
  p8: { accent: '#0F7E86', icon: Braces, label: 'Modul P8' },
  p9: { accent: '#3B5B9D', icon: Cpu, label: 'Modul P9' },
  p10: { accent: '#4F46E5', icon: Workflow, label: 'Modul P10' },
  p11: { accent: '#059669', icon: Layers, label: 'Modul P11' },
  p12: { accent: '#2E6F95', icon: Blocks, label: 'Modul P12' },

  // CPMK 3 (P19-P21)
  p19: { accent: '#4F46E5', icon: GitBranch, label: 'Modul P19' },
  p20: { accent: '#0F7E86', icon: Layers, label: 'Modul P20' },
  p21: { accent: '#3B5B9D', icon: Database, label: 'Modul P21' },

  // CPMK 4 (P23-P25)
  p23: { accent: '#059669', icon: Server, label: 'Modul P23' },
  p24: { accent: '#0F7E86', icon: Lock, label: 'Modul P24' },
  p25: { accent: '#3B5B9D', icon: Database, label: 'Modul P25' },
};

/**
 * Horizontal "Topics" quick-access grid (2 cols mobile, 4 cols desktop)
 * Maps cleanly onto existing navigation callbacks (lesson, lab, exam, cheatsheet).
 */
export const QUICK_TOPICS_BY_TRACK = {
  cpmk1a: [
    { id: 't-http', title: 'HTTP & URL', sub: 'P2 · DNS & Status', color: '#3B5B9D', icon: Globe, action: { type: 'lesson', id: 'p2-2' } },
    { id: 't-html', title: 'HTML5 Semantik', sub: 'P3 · Form & WCAG', color: '#2E6F95', icon: FileCode2, action: { type: 'lesson', id: 'p3-1' } },
    { id: 't-token', title: 'Design Token', sub: 'P4 · Cascade & Tema', color: '#4F46E5', icon: Palette, action: { type: 'lesson', id: 'p4-2' } },
    { id: 't-grid', title: 'Flexbox & Grid', sub: 'P5 · Layout 2D', color: '#0F7E86', icon: LayoutGrid, action: { type: 'lesson', id: 'p5-2' } },
    { id: 't-resp', title: 'Mobile-First', sub: 'P6 · 360/768/1280', color: '#059669', icon: Smartphone, action: { type: 'lesson', id: 'p6-1' } },
    { id: 't-lab-lay', title: 'Lab Viewport', sub: 'Slider Flex/Grid', color: '#0F7E86', icon: FlaskConical, action: { type: 'lab', id: 'frontend_layout' } },
    { id: 't-lab-box', title: 'Lab Box Model', sub: 'Live HTML & URL', color: '#3B5B9D', icon: Code2, action: { type: 'lab', id: 'html_css_sandbox' } },
    { id: 't-cs-1a', title: 'Ringkasan H-1', sub: 'P2–P6 + 10 Jebakan', color: '#4F46E5', icon: BookMarked, action: { type: 'cheatsheet' } },
  ],
  cpmk1b: [
    { id: 't-es6', title: 'Array Methods', sub: 'P8 · map/filter/find', color: '#0F7E86', icon: Braces, action: { type: 'lesson', id: 'p8-2' } },
    { id: 't-dom', title: 'DOM & Delegation', sub: 'P9 · textContent', color: '#3B5B9D', icon: Cpu, action: { type: 'lesson', id: 'p9-2' } },
    { id: 't-fetch', title: 'Async & fetch()', sub: 'P10 · respons.ok', color: '#4F46E5', icon: Workflow, action: { type: 'lesson', id: 'p10-1' } },
    { id: 't-state', title: 'State & Storage', sub: 'P11 · 5 Modul ES', color: '#059669', icon: Layers, action: { type: 'lesson', id: 'p11-2' } },
    { id: 't-vue', title: 'Vite & Vue 3', sub: 'P12 · props & dist/', color: '#2E6F95', icon: Blocks, action: { type: 'lesson', id: 'p12-2' } },
    { id: 't-lab-js', title: 'Lab JS & fetch', sub: 'Console Simulasi', color: '#0F7E86', icon: Terminal, action: { type: 'lab', id: 'js_console_lab' } },
    { id: 't-lab-st', title: 'Lab State & Vue', sub: 'JSON & localStorage', color: '#059669', icon: FlaskConical, action: { type: 'lab', id: 'dom_state_lab' } },
    { id: 't-cs-1b', title: 'Ringkasan H-1', sub: 'P8–P12 + 10 Jebakan', color: '#4F46E5', icon: BookMarked, action: { type: 'cheatsheet' } },
  ],
  cpmk3: [
    { id: 't-cf', title: 'Crow’s Foot ERD', sub: 'P19 · Kardinalitas', color: '#4F46E5', icon: GitBranch, action: { type: 'lesson', id: 'p19-3' } },
    { id: 't-norm', title: 'Normalisasi 1–3NF', sub: 'P20 · Dependensi', color: '#0F7E86', icon: Layers, action: { type: 'lesson', id: 'p20-2' } },
    { id: 't-ddl', title: '7 Aturan & DDL', sub: 'P20 · CREATE TABLE', color: '#3B5B9D', icon: FileCode2, action: { type: 'lesson', id: 'p20-3' } },
    { id: 't-sql', title: 'SQL Dua Arah', sub: 'P21 · JOIN & Subquery', color: '#059669', icon: Database, action: { type: 'lesson', id: 'p21-3' } },
    { id: 't-lab-cf', title: 'Lab Crow’s Foot', sub: 'Diagram Interaktif', color: '#4F46E5', icon: FlaskConical, action: { type: 'lab', id: 'crowsfoot' } },
    { id: 't-lab-nm', title: 'Lab Normalisasi', sub: 'Penguji Dependensi', color: '#0F7E86', icon: Workflow, action: { type: 'lab', id: 'normalization' } },
    { id: 't-lab-sq', title: 'SQL Playground', sub: '5 Dataset sql.js', color: '#3B5B9D', icon: Terminal, action: { type: 'lab', id: 'sqlsandbox' } },
    { id: 't-cs-3', title: 'Ringkasan H-1', sub: 'P19–P21 + Jebakan', color: '#059669', icon: BookMarked, action: { type: 'cheatsheet' } },
  ],
  cpmk4: [
    { id: 't-php1', title: 'Dasar Server PHP', sub: 'P23 · echo & Kutip', color: '#059669', icon: Server, action: { type: 'lesson', id: 'p23-1' } },
    { id: 't-php8', title: 'PHP 8 & .env', sub: 'P23 · strict & match', color: '#0F7E86', icon: Code2, action: { type: 'lesson', id: 'p23-3' } },
    { id: 't-auth', title: 'Form, Sesi & OWASP', sub: 'P24 · Hash & CSRF', color: '#4F46E5', icon: ShieldCheck, action: { type: 'lesson', id: 'p24-4' } },
    { id: 't-pdo', title: 'Koneksi PDO & .env', sub: 'P25 · db.php & DSN', color: '#3B5B9D', icon: Database, action: { type: 'lesson', id: 'p25-1' } },
    { id: 't-crud', title: 'INSERT, UPDATE & PRG', sub: 'P25 · Prepared Stmt', color: '#059669', icon: Layers, action: { type: 'lesson', id: 'p25-2' } },
    { id: 't-del', title: 'DELETE & 7 Cek CRUD', sub: 'P25 · Repo & POST', color: '#0F7E86', icon: Lock, action: { type: 'lesson', id: 'p25-4' } },
    { id: 't-lab-pdo', title: 'Lab PDO & CRUD', sub: 'Simulasi kampus.mhs', color: '#3B5B9D', icon: FlaskConical, action: { type: 'lab', id: 'pdo_crud' } },
    { id: 't-cs-4', title: 'Ringkasan H-1', sub: 'P23–P25 + OWASP', color: '#059669', icon: BookMarked, action: { type: 'cheatsheet' } },
  ],
};

export function sumDurationMinutes(lessons = []) {
  return lessons.reduce((acc, l) => {
    const match = String(l.duration || '').match(/\d+/);
    return acc + (match ? Number(match[0]) : 5);
  }, 0);
}
