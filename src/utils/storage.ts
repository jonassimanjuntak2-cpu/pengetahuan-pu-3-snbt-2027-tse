import type { AppScreen, StoredProgress } from '../types/quiz';

export const STORAGE_KEY = 'ppu_gacor_mister_jonas_3_progress_v1';
export const STORAGE_VERSION = 1;

export function createInitialProgress(screen: AppScreen = 'cover'): StoredProgress {
  return {
    version: STORAGE_VERSION,
    screen,
    activeGroupIndex: 0,
    answers: {},
    flagged: [],
    elapsedSeconds: 0,
    submittedAt: null,
  };
}

export function loadProgress(maxGroupIndex: number): StoredProgress | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== STORAGE_VERSION) {
      return null;
    }

    const validScreens: AppScreen[] = ['cover', 'instructions', 'exam', 'results'];
    const screen: AppScreen = validScreens.includes(parsed.screen as AppScreen)
      ? (parsed.screen as AppScreen)
      : 'cover';

    const activeGroupIndex =
      typeof parsed.activeGroupIndex === 'number' &&
      parsed.activeGroupIndex >= 0 &&
      parsed.activeGroupIndex <= maxGroupIndex
        ? parsed.activeGroupIndex
        : 0;

    const answers: Record<number, number> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [key, val] of Object.entries(parsed.answers)) {
        const qId = Number(key);
        if (
          Number.isInteger(qId) &&
          qId >= 1 &&
          qId <= 20 &&
          typeof val === 'number' &&
          Number.isInteger(val) &&
          val >= 0 &&
          val <= 4
        ) {
          answers[qId] = val;
        }
      }
    }

    const flagged: number[] = Array.isArray(parsed.flagged)
      ? parsed.flagged.filter(
          (id): id is number => typeof id === 'number' && Number.isInteger(id) && id >= 1 && id <= 20
        )
      : [];

    const elapsedSeconds =
      typeof parsed.elapsedSeconds === 'number' && Number.isFinite(parsed.elapsedSeconds) && parsed.elapsedSeconds >= 0
        ? Math.floor(parsed.elapsedSeconds)
        : 0;

    return {
      version: STORAGE_VERSION,
      screen,
      activeGroupIndex,
      answers,
      flagged,
      elapsedSeconds,
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
    };
  } catch {
    return null;
  }
}

export function saveProgress(progress: StoredProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
