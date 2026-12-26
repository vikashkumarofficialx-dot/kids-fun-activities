import type { Locale, UserProgressState } from "@/data/types";

export const EMPTY_PROGRESS: UserProgressState = {
  favorites: [],
  completedActivityIds: [],
  completedBridgeIds: [],
  completedGameSlugs: [],
  completedDates: [],
  lastCompletedDate: null,
};

export interface StorageRepository {
  loadLocale(): Locale;
  saveLocale(locale: Locale): void;
  loadProgress(): UserProgressState;
  saveProgress(state: UserProgressState): void;
}

const LOCALE_KEY = "kfa_locale_v1";
const PROGRESS_KEY = "kfa_progress_v1";

/**
 * LocalStorage implementation for the zero-backend MVP.
 * Phase 2 can swap in a Supabase-backed repository implementing StorageRepository.
 */
export const localStorageRepository: StorageRepository = {
  loadLocale(): Locale {
    if (typeof window === "undefined") return "en";
    try {
      const value = window.localStorage.getItem(LOCALE_KEY);
      return value === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  },

  saveLocale(locale: Locale): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  },

  loadProgress(): UserProgressState {
    if (typeof window === "undefined") return EMPTY_PROGRESS;
    try {
      const raw = window.localStorage.getItem(PROGRESS_KEY);
      if (!raw) return EMPTY_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<UserProgressState>;
      return {
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        completedActivityIds: Array.isArray(parsed.completedActivityIds)
          ? parsed.completedActivityIds
          : [],
        completedBridgeIds: Array.isArray(parsed.completedBridgeIds)
          ? parsed.completedBridgeIds
          : [],
        completedGameSlugs: Array.isArray(parsed.completedGameSlugs)
          ? parsed.completedGameSlugs
          : [],
        completedDates: Array.isArray(parsed.completedDates) ? parsed.completedDates : [],
        lastCompletedDate:
          typeof parsed.lastCompletedDate === "string" ? parsed.lastCompletedDate : null,
      };
    } catch {
      return EMPTY_PROGRESS;
    }
  },

  saveProgress(state: UserProgressState): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors gracefully
    }
  },
};
