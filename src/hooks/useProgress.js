import { useCallback, useEffect, useState } from 'react';

const PROGRESS_KEY = 'pabw_db_mastery_progress_v1';

const DEFAULT_PROGRESS = {
  completedLessons: [],
  lessonStages: {}, // { [lessonId]: { theory: bool, practice: bool, exam: bool } }
  completedChallenges: [],
  completedLabs: [],
  examHistory: [],
  topicStats: {
    web_http: { correct: 0, total: 0 },
    html_a11y: { correct: 0, total: 0 },
    css_tokens: { correct: 0, total: 0 },
    layout_responsive: { correct: 0, total: 0 },
    js_modern: { correct: 0, total: 0 },
    dom_events: { correct: 0, total: 0 },
    async_json: { correct: 0, total: 0 },
    modules_spa: { correct: 0, total: 0 },
    erd: { correct: 0, total: 0 },
    normalization: { correct: 0, total: 0 },
    mapping_ddl: { correct: 0, total: 0 },
    sql_predict: { correct: 0, total: 0 },
    sql_write: { correct: 0, total: 0 },
    php_basics: { correct: 0, total: 0 },
    php_modern: { correct: 0, total: 0 },
    php_form_session: { correct: 0, total: 0 },
    php_security: { correct: 0, total: 0 },
  },
  lastLessonId: 'p19-1',
  lastLessonByTrack: {
    cpmk1a: 'p2-1',
    cpmk1b: 'p8-1',
    cpmk3: 'p19-1',
    cpmk4: 'p23-1',
  },
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      lessonStages: parsed.lessonStages || {},
      lastLessonByTrack: {
        ...DEFAULT_PROGRESS.lastLessonByTrack,
        ...(parsed.lastLessonByTrack || {}),
      },
      topicStats: {
        ...DEFAULT_PROGRESS.topicStats,
        ...(parsed.topicStats || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const markLessonStage = useCallback((lessonId, stage, topicKey) => {
    setProgress((prev) => {
      const current = prev.lessonStages[lessonId] || {
        theory: false,
        practice: false,
        exam: false,
      };
      if (current[stage]) return prev;

      const updatedLesson = { ...current, [stage]: true };
      const nextStages = { ...prev.lessonStages, [lessonId]: updatedLesson };

      // Mark overall lesson completed once exam or both theory+practice are done
      const shouldComplete =
        updatedLesson.exam || (updatedLesson.theory && updatedLesson.practice);
      const nextCompleted =
        shouldComplete && !prev.completedLessons.includes(lessonId)
          ? [...prev.completedLessons, lessonId]
          : prev.completedLessons;

      const nextStats = { ...prev.topicStats };
      if ((stage === 'practice' || stage === 'exam') && topicKey && nextStats[topicKey]) {
        nextStats[topicKey] = {
          correct: nextStats[topicKey].correct + 1,
          total: nextStats[topicKey].total + 1,
        };
      }

      return {
        ...prev,
        lessonStages: nextStages,
        completedLessons: nextCompleted,
        topicStats: nextStats,
      };
    });
  }, []);

  const markLessonComplete = useCallback((lessonId) => {
    setProgress((prev) => {
      const current = prev.lessonStages[lessonId] || {
        theory: false,
        practice: false,
        exam: false,
      };
      const nextStages = {
        ...prev.lessonStages,
        [lessonId]: { ...current, theory: true },
      };
      const nextCompleted = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        lessonStages: nextStages,
        completedLessons: nextCompleted,
      };
    });
  }, []);

  const setLastLesson = useCallback((lessonId, track) => {
    setProgress((prev) => ({
      ...prev,
      lastLessonId: lessonId,
      lastLessonByTrack: track
        ? { ...(prev.lastLessonByTrack || {}), [track]: lessonId }
        : prev.lastLessonByTrack,
    }));
  }, []);

  const markChallengeComplete = useCallback((challengeId, topicKey) => {
    setProgress((prev) => {
      const already = prev.completedChallenges.includes(challengeId);
      const nextCompleted = already
        ? prev.completedChallenges
        : [...prev.completedChallenges, challengeId];

      const nextStats = { ...prev.topicStats };
      if (!already && topicKey && nextStats[topicKey]) {
        nextStats[topicKey] = {
          correct: nextStats[topicKey].correct + 1,
          total: nextStats[topicKey].total + 1,
        };
      }
      return {
        ...prev,
        completedChallenges: nextCompleted,
        topicStats: nextStats,
      };
    });
  }, []);

  const markLabComplete = useCallback((labId) => {
    setProgress((prev) => {
      if (prev.completedLabs.includes(labId)) return prev;
      return {
        ...prev,
        completedLabs: [...prev.completedLabs, labId],
      };
    });
  }, []);

  const recordExamResult = useCallback((result) => {
    setProgress((prev) => {
      const nextStats = { ...prev.topicStats };
      for (const [topic, delta] of Object.entries(result.byTopic || {})) {
        if (nextStats[topic]) {
          nextStats[topic] = {
            correct: nextStats[topic].correct + delta.correct,
            total: nextStats[topic].total + delta.total,
          };
        }
      }
      return {
        ...prev,
        examHistory: [result, ...prev.examHistory].slice(0, 12),
        topicStats: nextStats,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    markLessonStage,
    markLessonComplete,
    setLastLesson,
    markChallengeComplete,
    markLabComplete,
    recordExamResult,
    resetProgress,
  };
}
