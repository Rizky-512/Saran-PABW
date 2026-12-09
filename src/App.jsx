import { useEffect, useState } from 'react';
import { getTrackForLabId, getTrackForLessonId, TRACKS_BY_ID } from './data/tracks';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { useStudySession } from './hooks/useStudySession';
import { Navbar } from './components/Layout/Navbar';
import { QuickResumeBar } from './components/Layout/QuickResumeBar';
import { ScrollToTopButton } from './components/Layout/ScrollToTopButton';
import { Dashboard } from './components/Layout/Dashboard';
import { GuidedCourse } from './components/Course/GuidedCourse';
import { LabsHub } from './components/Labs/LabsHub';
import { ExamSimulator } from './components/Exam/ExamSimulator';
import { CheatSheetView } from './components/CheatSheet/CheatSheetView';
import { EyeBreakNotice } from './components/Study/StudySessionBar';

const TRACK_KEY = 'pabw_active_track_v1';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const session = useStudySession();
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
      return saved && TRACKS_BY_ID[saved] ? saved : 'cpmk1a';
    } catch {
      return 'cpmk1a';
    }
  });

  const [activeView, setActiveView] = useState('dashboard');
  const [zenMode, setZenMode] = useState(false);
  const [showResumeBar, setShowResumeBar] = useState(true);

  const initialTrackObj = TRACKS_BY_ID[activeTrack] || TRACKS_BY_ID.cpmk1a;
  const [activeLessonId, setActiveLessonId] = useState(
    progress.lastLessonByTrack?.[activeTrack] || initialTrackObj.lessons[0].id
  );
  const [activeLab, setActiveLab] = useState(initialTrackObj.defaultLab);

  useEffect(() => {
    try {
      localStorage.setItem(TRACK_KEY, activeTrack);
    } catch {
      // ignore
    }
  }, [activeTrack]);

  const handleSelectTrack = (nextTrack) => {
    const tObj = TRACKS_BY_ID[nextTrack];
    if (!tObj) return;
    setActiveTrack(nextTrack);
    setActiveLessonId(progress.lastLessonByTrack?.[nextTrack] || tObj.lessons[0].id);
    setActiveLab(tObj.defaultLab);
  };

  const handleStartLesson = (lessonId) => {
    const inferredTrack = getTrackForLessonId(lessonId);
    if (inferredTrack !== activeTrack) setActiveTrack(inferredTrack);
    setActiveLessonId(lessonId);
    setLastLesson(lessonId, inferredTrack);
    setActiveView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId) => {
    const trackObj = TRACKS_BY_ID[activeTrack] || TRACKS_BY_ID.cpmk1a;
    const resolvedLab = labId || trackObj.defaultLab;
    const inferredTrack = getTrackForLabId(resolvedLab);
    if (inferredTrack !== activeTrack) setActiveTrack(inferredTrack);
    setActiveLab(resolvedLab);
    setActiveView('labs');
    setZenMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view) => {
    setActiveView(view);
    if (view !== 'course') setZenMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTrackObj = TRACKS_BY_ID[activeTrack] || TRACKS_BY_ID.cpmk1a;
  const effectiveLessonId = currentTrackObj.lessons.some((l) => l.id === activeLessonId)
    ? activeLessonId
    : currentTrackObj.lessons[0].id;

  const hideChrome = zenMode && activeView === 'course';

  return (
    <div className="min-h-screen flex flex-col">
      {!hideChrome && (
        <QuickResumeBar
          visible={showResumeBar && activeView !== 'course'}
          onDismiss={() => setShowResumeBar(false)}
          activeTrack={activeTrack}
          progress={progress}
          onResumeLesson={handleStartLesson}
        />
      )}

      {!hideChrome && (
        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          activeTrack={activeTrack}
          onSelectTrack={handleSelectTrack}
          theme={theme}
          onToggleTheme={toggleTheme}
          session={session}
        />
      )}

      <EyeBreakNotice session={session} />

      <main className="flex-1 max-w-[1180px] w-full mx-auto px-4 sm:px-6 py-8">
        {activeView === 'dashboard' && (
          <Dashboard
            activeTrack={activeTrack}
            onSelectTrack={handleSelectTrack}
            progress={progress}
            session={session}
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
            zenMode={zenMode}
            onToggleZenMode={setZenMode}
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

      {!hideChrome && (
        <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4 px-6 text-center text-xs text-[var(--text-muted)]">
          PABW Notes (SIF302) · CPMK 1 (P2–P6 &amp; P8–P12), CPMK 3 (P19–P21), CPMK 4 (P23–P24) · Progres &amp; sesi harian tersimpan lokal di browser
        </footer>
      )}

      <ScrollToTopButton />
    </div>
  );
}

export default App;
