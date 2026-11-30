"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultLang, htmlLang, translations, type Dictionary } from "./translations";
import type { Lang, Localized } from "./site-config";

import { LANG_STORAGE_KEY } from "./translations";
export { LANG_STORAGE_KEY };

interface I18nValue {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
  /** Выбрать нужный язык из объекта { kk, ru } */
  l: (value: Localized) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

function readStoredLang(): Lang | null {
  try {
    const v = window.localStorage.getItem(LANG_STORAGE_KEY);
    return v === "kk" || v === "ru" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Язык меняется ТОЛЬКО по выбору пользователя и запоминается в localStorage.
 * Браузер/геолокация не учитываются. Первый рендер всегда на языке по умолчанию
 * (совпадает со статическим HTML → нет ошибок гидратации), затем применяется
 * сохранённый выбор. Пока он не применён, inline-скрипт в <head> держит
 * страницу прозрачной (класс lang-pending), поэтому мерцания нет.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(defaultLang);

  useEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== defaultLang) setLangState(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = htmlLang[lang];
    document.title = translations[lang].meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", translations[lang].meta.description);
    // показать страницу после применения сохранённого языка
    requestAnimationFrame(() => root.classList.remove("lang-pending"));
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* приватный режим — просто не сохраняем */
    }
  }, []);

  const value = useMemo<I18nValue>(
    () => ({ lang, t: translations[lang], setLang, l: (v) => v[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
