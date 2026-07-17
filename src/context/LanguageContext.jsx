import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import en from "../i18n/en.json";
import vi from "../i18n/vi.json";

const LanguageContext = createContext(null);
const STORAGE_KEY = "aio.lang";
const DICTS = { en, vi };

function detectDefaultLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && DICTS[saved]) return saved;
  } catch {
    /* ignore */
  }
  const nav = (navigator.language || "en").toLowerCase();
  return nav.startsWith("vi") ? "vi" : "en";
}

function resolve(dict, key) {
  return key.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectDefaultLang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const setLang = useCallback((value) => {
    if (DICTS[value]) setLangState(value);
  }, []);

  const t = useCallback(
    (key, vars) => {
      let str = resolve(DICTS[lang], key);
      if (str === undefined) str = resolve(DICTS.en, key);
      if (str === undefined) return key;
      if (vars && typeof str === "string") {
        Object.entries(vars).forEach(([k, v]) => {
          str = str.replaceAll(`{${k}}`, v);
        });
      }
      return str;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
