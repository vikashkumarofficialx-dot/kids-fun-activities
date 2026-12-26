"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getUi } from "@/data/i18n";
import type { Locale, LocalizedText } from "@/data/types";
import { localStorageRepository } from "@/lib/storage";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  tx: (text: LocalizedText) => string;
  ui: ReturnType<typeof getUi>;
  hydrated: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const listeners = new Set<() => void>();
let cachedLocale: Locale | null = null;

function subscribeLocale(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === "kfa_locale_v1") {
      cachedLocale = null;
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getLocaleSnapshot(): Locale {
  if (cachedLocale === null) {
    cachedLocale = localStorageRepository.loadLocale();
  }
  return cachedLocale;
}

function getServerLocaleSnapshot(): Locale {
  return "en";
}

function emitLocale(next: Locale) {
  cachedLocale = next;
  localStorageRepository.saveLocale(next);
  listeners.forEach((l) => l());
}

const noopSubscribe = () => () => {};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    emitLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getLocaleSnapshot();
    emitLocale(current === "en" ? "hi" : "en");
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      tx: (text: LocalizedText) => (locale === "hi" ? text.hi : text.en),
      ui: getUi(locale),
      hydrated,
    }),
    [locale, setLocale, toggleLocale, hydrated]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
