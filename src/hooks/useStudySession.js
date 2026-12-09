import { useCallback, useEffect, useState } from 'react';

const SESSION_KEY = 'pabw_study_session_v1';
const DAILY_GOAL_SEC = 60 * 60; // 60 minutes daily target
const SPRINT_SEC = 18 * 60; // 18-minute focused sprint (3x18m + 3x2m = 60m)
const BREAK_SEC = 2 * 60; // 2-minute eye-rest micro-break (20-20-20 rule)

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadSessionData() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return { dailySeconds: {}, sprintsCompletedToday: 0, lastDate: getTodayKey() };
    const parsed = JSON.parse(raw);
    const today = getTodayKey();
    return {
      dailySeconds: parsed.dailySeconds || {},
      sprintsCompletedToday: parsed.lastDate === today ? parsed.sprintsCompletedToday || 0 : 0,
      lastDate: today,
    };
  } catch {
    return { dailySeconds: {}, sprintsCompletedToday: 0, lastDate: getTodayKey() };
  }
}

export function useStudySession() {
  const [data, setData] = useState(loadSessionData);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('sprint'); // 'sprint' | 'break'
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState(SPRINT_SEC);
  const [breakBanner, setBreakBanner] = useState(false);

  const todayKey = getTodayKey();
  const todaySeconds = data.dailySeconds[todayKey] || 0;

  useEffect(() => {
    try {
      // Keep only last 14 days so localStorage stays tiny
      const keys = Object.keys(data.dailySeconds).sort().slice(-14);
      const trimmed = {};
      for (const k of keys) trimmed[k] = data.dailySeconds[k];
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          dailySeconds: trimmed,
          sprintsCompletedToday: data.sprintsCompletedToday,
          lastDate: todayKey,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [data, todayKey]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const currentDay = getTodayKey();
      if (phase === 'sprint') {
        setData((prev) => ({
          ...prev,
          lastDate: currentDay,
          dailySeconds: {
            ...prev.dailySeconds,
            [currentDay]: (prev.dailySeconds[currentDay] || 0) + 1,
          },
        }));
      }

      setPhaseSecondsLeft((left) => {
        if (left <= 1) {
          if (phase === 'sprint') {
            setPhase('break');
            setBreakBanner(true);
            setData((prev) => ({
              ...prev,
              sprintsCompletedToday: (prev.sprintsCompletedToday || 0) + 1,
            }));
            return BREAK_SEC;
          }
          // Break finished -> back to sprint (paused gently so user chooses when to resume)
          setPhase('sprint');
          setBreakBanner(false);
          setRunning(false);
          return SPRINT_SEC;
        }
        return left - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase]);

  const toggleTimer = useCallback(() => {
    setRunning((r) => !r);
  }, []);

  const resetSprint = useCallback(() => {
    setRunning(false);
    setPhase('sprint');
    setPhaseSecondsLeft(SPRINT_SEC);
    setBreakBanner(false);
  }, []);

  const triggerEyeBreak = useCallback(() => {
    setPhase('break');
    setPhaseSecondsLeft(BREAK_SEC);
    setBreakBanner(true);
    setRunning(true);
  }, []);

  const skipBreak = useCallback(() => {
    setPhase('sprint');
    setPhaseSecondsLeft(SPRINT_SEC);
    setBreakBanner(false);
    setRunning(true);
  }, []);

  const dismissBreakBanner = useCallback(() => {
    setBreakBanner(false);
  }, []);

  // Build quiet 7-day history for consistency strip
  const last7Days = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    const label = d.toLocaleDateString('id-ID', { weekday: 'short' }).slice(0, 3);
    const mins = Math.floor((data.dailySeconds[key] || 0) / 60);
    last7Days.push({ key, label, mins, isToday: offset === 0 });
  }

  return {
    todayMinutes: Math.floor(todaySeconds / 60),
    todaySeconds,
    dailyGoalMinutes: Math.floor(DAILY_GOAL_SEC / 60),
    dailyPct: Math.min(100, Math.round((todaySeconds / DAILY_GOAL_SEC) * 100)),
    sprintsCompletedToday: data.sprintsCompletedToday || 0,
    running,
    phase,
    phaseSecondsLeft,
    breakBanner,
    last7Days,
    toggleTimer,
    resetSprint,
    triggerEyeBreak,
    skipBreak,
    dismissBreakBanner,
  };
}
