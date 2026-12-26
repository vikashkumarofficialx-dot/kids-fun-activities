"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { UserProgressState } from "@/data/types";
import { calculateGentleStreak, getUnlockedStickers } from "@/lib/daily";
import { EMPTY_PROGRESS, localStorageRepository } from "@/lib/storage";
import { getLocalDateKey } from "@/lib/utils";

interface ProgressContextValue {
  progress: UserProgressState;
  hydrated: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  isActivityDone: (id: string) => boolean;
  toggleActivityDone: (id: string) => void;
  isBridgeDone: (id: string) => boolean;
  markBridgeDone: (id: string) => void;
  markGameDone: (slug: string) => void;
  streak: number;
  totalCompleted: number;
  unlockedStickers: ReturnType<typeof getUnlockedStickers>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const progressListeners = new Set<() => void>();
let cachedProgress: UserProgressState | null = null;

function subscribeProgress(onStoreChange: () => void) {
  progressListeners.add(onStoreChange);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === "kfa_progress_v1") {
      cachedProgress = null;
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    progressListeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getProgressSnapshot(): UserProgressState {
  if (cachedProgress === null) {
    cachedProgress = localStorageRepository.loadProgress();
  }
  return cachedProgress;
}

function getServerProgressSnapshot(): UserProgressState {
  return EMPTY_PROGRESS;
}

function commitProgress(updater: (prev: UserProgressState) => UserProgressState) {
  const next = updater(getProgressSnapshot());
  cachedProgress = next;
  localStorageRepository.saveProgress(next);
  progressListeners.forEach((l) => l());
}

const noopSubscribe = () => () => {};

export function ProgressProvider({ children }: { children: ReactNode }) {
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot
  );
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const toggleFavorite = useCallback((id: string) => {
    commitProgress((prev) => {
      const exists = prev.favorites.includes(id);
      return {
        ...prev,
        favorites: exists
          ? prev.favorites.filter((item) => item !== id)
          : [...prev.favorites, id],
      };
    });
  }, []);

  const toggleActivityDone = useCallback((id: string) => {
    const todayKey = getLocalDateKey();
    commitProgress((prev) => {
      const exists = prev.completedActivityIds.includes(id);
      if (exists) {
        return {
          ...prev,
          completedActivityIds: prev.completedActivityIds.filter((item) => item !== id),
        };
      }
      const dates = prev.completedDates.includes(todayKey)
        ? prev.completedDates
        : [...prev.completedDates, todayKey];
      return {
        ...prev,
        completedActivityIds: [...prev.completedActivityIds, id],
        completedDates: dates,
        lastCompletedDate: todayKey,
      };
    });
  }, []);

  const markBridgeDone = useCallback((id: string) => {
    const todayKey = getLocalDateKey();
    commitProgress((prev) => {
      const completedBridgeIds = prev.completedBridgeIds.includes(id)
        ? prev.completedBridgeIds
        : [...prev.completedBridgeIds, id];
      const dates = prev.completedDates.includes(todayKey)
        ? prev.completedDates
        : [...prev.completedDates, todayKey];
      return {
        ...prev,
        completedBridgeIds,
        completedDates: dates,
        lastCompletedDate: todayKey,
      };
    });
  }, []);

  const markGameDone = useCallback((slug: string) => {
    commitProgress((prev) => ({
      ...prev,
      completedGameSlugs: prev.completedGameSlugs.includes(slug)
        ? prev.completedGameSlugs
        : [...prev.completedGameSlugs, slug],
    }));
  }, []);

  const value = useMemo<ProgressContextValue>(() => {
    const totalCompleted =
      progress.completedActivityIds.length + progress.completedBridgeIds.length;
    const streak = calculateGentleStreak(progress.completedDates);
    return {
      progress,
      hydrated,
      isFavorite: (id: string) => progress.favorites.includes(id),
      toggleFavorite,
      isActivityDone: (id: string) => progress.completedActivityIds.includes(id),
      toggleActivityDone,
      isBridgeDone: (id: string) => progress.completedBridgeIds.includes(id),
      markBridgeDone,
      markGameDone,
      streak,
      totalCompleted,
      unlockedStickers: getUnlockedStickers(totalCompleted),
    };
  }, [progress, hydrated, toggleFavorite, toggleActivityDone, markBridgeDone, markGameDone]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return ctx;
}
