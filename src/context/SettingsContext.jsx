import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../lib/useLocalStorage";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [apiKey, setApiKey, removeApiKey] = useLocalStorage("aio.apiNinjasKey", "");
  const [favorites, setFavorites] = useLocalStorage("aio.favorites", []);
  const [history, setHistory] = useLocalStorage("aio.history", {});

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const pushHistory = (toolId, entry, limit = 25) => {
    setHistory((prev) => {
      const list = prev[toolId] || [];
      const next = [{ ...entry, ts: Date.now() }, ...list].slice(0, limit);
      return { ...prev, [toolId]: next };
    });
  };

  const clearHistory = (toolId) => {
    setHistory((prev) => ({ ...prev, [toolId]: [] }));
  };

  const clearAllData = () => {
    [
      "aio.theme",
      "aio.lang",
      "aio.apiNinjasKey",
      "aio.favorites",
      "aio.history",
    ].forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  };

  const value = useMemo(
    () => ({
      apiKey,
      setApiKey,
      removeApiKey,
      favorites,
      toggleFavorite,
      history,
      pushHistory,
      clearHistory,
      clearAllData,
    }),
    [apiKey, favorites, history]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
