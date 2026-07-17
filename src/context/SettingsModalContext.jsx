import { createContext, useContext } from "react";

export const SettingsModalContext = createContext({ openSettings: () => {} });

export function useSettingsModal() {
  return useContext(SettingsModalContext);
}
