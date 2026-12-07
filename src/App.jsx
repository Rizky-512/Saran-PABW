import { useMemo, useState } from 'react';
import { ALL_LESSONS } from './data/curriculum';
import { WRITE_CHALLENGES, PREDICT_CHALLENGES } from './data/sqlChallenges';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { Navbar } from './components/Layout/Navbar';
import { Dashboard } from './components/Layout/Dashboard';
import { GuidedCourse } from './components/Course/GuidedCourse';
import { LabsHub } from './components/Labs/LabsHub';
import { ExamSimulator } from './components/Exam/ExamSimulator';
import { CheatSheetView } from './components/CheatSheet/CheatSheetView';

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

  const [activeView, setActiveView] = useState('dashboard');
  const [activeLessonId, setActiveLessonId] = useState(progress.lastLessonId || 'p19-1');
  const [activeLab, setActiveLab] = useState('crowsfoot');

  const overallPct = useMemo(() => {
    const stageUnitsTotal = ALL_LESSONS.length * 3;
    const stageUnitsDone = ALL_LESSONS.reduce((acc, l) => {
      const st = progress.lessonStages?.[l.id] || {};
      return acc + (st.theory ? 1 : 0) + (st.practice ? 1 : 0) + (st.exam ? 1 : 0);
    }, 0);

    const extraTotal = WRITE_CHALLENGES.length + PREDICT_CHALLENGES.length;
    const extraDone = progress.completedChallenges.length;
    return Math.min(
      100,
      Math.round(((stageUnitsDone + extraDone) / (stageUnitsTotal + extraTotal)) * 100)
    );
  }, [progress]);

  const handleStartLesson = (lessonId) => {
    setActiveLessonId(lessonId);
    setLastLesson(lessonId);
    setActiveView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId = 'crowsfoot') => {
    setActiveLab(labId);
    setActiveView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        overallPct={overallPct}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-7">
        {activeView === 'dashboard' && (
          <Dashboard
            progress={progress}
            overallPct={overallPct}
            onStartLesson={handleStartLesson}
            onOpenLab={handleOpenLab}
            onOpenExam={() => handleNavigate('exam')}
            onOpenCheatSheet={() => handleNavigate('cheatsheet')}
            onResetProgress={resetProgress}
          />
        )}

        {activeView === 'course' && (
          <GuidedCourse
            activeLessonId={activeLessonId}
            completedLessons={progress.completedLessons}
            lessonStages={progress.lessonStages}
            onSelectLesson={(id) => {
              setActiveLessonId(id);
              setLastLesson(id);
            }}
            onMarkStage={markLessonStage}
            onOpenLab={handleOpenLab}
          />
        )}

        {activeView === 'labs' && (
          <LabsHub
            activeLab={activeLab}
            onSelectLab={setActiveLab}
            completedChallenges={progress.completedChallenges}
            onChallengeComplete={markChallengeComplete}
            onCompleteLab={markLabComplete}
          />
        )}

        {activeView === 'exam' && (
          <ExamSimulator
            examHistory={progress.examHistory}
            onRecordResult={recordExamResult}
          />
        )}

        {activeView === 'cheatsheet' && <CheatSheetView />}
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4 px-6 text-center text-xs text-[var(--text-muted)]">
        PABW DB Mastery · Kursus 3 Tahap (Teori → Praktek Terbimbing → Ujian Coding) SIF302 Pertemuan 19–21 · Berjalan 100% lokal di browser dengan sql.js
      </footer>
    </div>
  );
}

export default App;
