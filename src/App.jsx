import { useEffect, useState } from 'react';
import { ALL_LESSONS } from './data/curriculum';
import { ALL_PHP_LESSONS } from './data/phpCurriculum';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { Navbar } from './components/Layout/Navbar';
import { Dashboard } from './components/Layout/Dashboard';
import { GuidedCourse } from './components/Course/GuidedCourse';
import { LabsHub } from './components/Labs/LabsHub';
import { ExamSimulator } from './components/Exam/ExamSimulator';
import { CheatSheetView } from './components/CheatSheet/CheatSheetView';

const TRACK_KEY = 'pabw_active_track_v1';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    progress,
    markLessonStage,
    setLastLesson,
    markChallengeComplete,
    markLabComplete,
    recordExamResult,
    resetProgress,
  } = useProgress();

  const [activeTrack, setActiveTrack] = useState(() => {
    try {
      const saved = localStorage.getItem(TRACK_KEY);
      return saved === 'cpmk4' ? 'cpmk4' : 'cpmk3';
    } catch {
      return 'cpmk3';
    }
  });

  const [activeView, setActiveView] = useState('dashboard');
  const [activeLessonId, setActiveLessonId] = useState(
    progress.lastLessonByTrack?.[activeTrack] || (activeTrack === 'cpmk4' ? 'p23-1' : 'p19-1')
  );
  const [activeLab, setActiveLab] = useState(activeTrack === 'cpmk4' ? 'php_runner' : 'crowsfoot');

  useEffect(() => {
    try {
      localStorage.setItem(TRACK_KEY, activeTrack);
    } catch {
      // ignore
    }
  }, [activeTrack]);

  const handleSelectTrack = (nextTrack) => {
    setActiveTrack(nextTrack);
    const defaultLesson =
      progress.lastLessonByTrack?.[nextTrack] || (nextTrack === 'cpmk4' ? 'p23-1' : 'p19-1');
    setActiveLessonId(defaultLesson);
    setActiveLab(nextTrack === 'cpmk4' ? 'php_runner' : 'crowsfoot');
  };

  const handleStartLesson = (lessonId) => {
    const inferredTrack = ALL_PHP_LESSONS.some((l) => l.id === lessonId) ? 'cpmk4' : 'cpmk3';
    if (inferredTrack !== activeTrack) setActiveTrack(inferredTrack);
    setActiveLessonId(lessonId);
    setLastLesson(lessonId, inferredTrack);
    setActiveView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId) => {
    const resolvedLab = labId || (activeTrack === 'cpmk4' ? 'php_runner' : 'crowsfoot');
    const inferredTrack =
      resolvedLab === 'php_runner' || resolvedLab === 'php_security' ? 'cpmk4' : 'cpmk3';
    if (inferredTrack !== activeTrack) setActiveTrack(inferredTrack);
    setActiveLab(resolvedLab);
    setActiveView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keep activeLessonId aligned with activeTrack
  const trackLessons = activeTrack === 'cpmk4' ? ALL_PHP_LESSONS : ALL_LESSONS;
  const effectiveLessonId = trackLessons.some((l) => l.id === activeLessonId)
    ? activeLessonId
    : trackLessons[0].id;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        activeTrack={activeTrack}
        onSelectTrack={handleSelectTrack}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-6 py-8">
        {activeView === 'dashboard' && (
          <Dashboard
            activeTrack={activeTrack}
            onSelectTrack={handleSelectTrack}
            progress={progress}
            onStartLesson={handleStartLesson}
            onOpenLab={handleOpenLab}
            onOpenExam={() => handleNavigate('exam')}
            onOpenCheatSheet={() => handleNavigate('cheatsheet')}
            onResetProgress={resetProgress}
          />
        )}

        {activeView === 'course' && (
          <GuidedCourse
            activeTrack={activeTrack}
            activeLessonId={effectiveLessonId}
            completedLessons={progress.completedLessons}
            lessonStages={progress.lessonStages}
            onSelectLesson={(id) => {
              setActiveLessonId(id);
              setLastLesson(id, activeTrack);
            }}
            onMarkStage={markLessonStage}
            onOpenLab={handleOpenLab}
          />
        )}

        {activeView === 'labs' && (
          <LabsHub
            activeTrack={activeTrack}
            onSelectTrack={handleSelectTrack}
            activeLab={activeLab}
            onSelectLab={setActiveLab}
            completedChallenges={progress.completedChallenges}
            onChallengeComplete={markChallengeComplete}
            onCompleteLab={markLabComplete}
          />
        )}

        {activeView === 'exam' && (
          <ExamSimulator
            activeTrack={activeTrack}
            onSelectTrack={handleSelectTrack}
            examHistory={progress.examHistory}
            onRecordResult={recordExamResult}
          />
        )}

        {activeView === 'cheatsheet' && (
          <CheatSheetView
            activeTrack={activeTrack}
            onSelectTrack={handleSelectTrack}
          />
        )}
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-4 px-6 text-center text-xs text-[var(--text-muted)]">
        PABW Notes (SIF302) · CPMK 3 Database (P19–P21) &amp; CPMK 4 PHP Modern (P23–P24) · Progres tersimpan lokal di browser masing-masing
      </footer>
    </div>
  );
}

export default App;
