"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { writeStorage } from "@/common/lib/storage";

const THEME_STORAGE_KEY = "theme";

type Theme = "light" | "dark";
type ThemeContextValue = { theme: Theme; toggleTheme: () => void };

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// The `dark` class on <html> is the source of truth. The inline script in `app/layout.tsx` sets it
// before first paint.
const readTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const subscribeToTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};

const toggleTheme = () => {
  const next: Theme = readTheme() === "dark" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  writeStorage(THEME_STORAGE_KEY, next);
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, readTheme, () => "light");
  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
