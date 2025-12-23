"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";

export type Theme = "light" | "dark" | "system";
export type AiVerbosity = "concise" | "balanced" | "detailed";

export interface Settings {
  theme: Theme;
  searchRegion: string;
  aiSummaryEnabled: boolean;
  aiVerbosity: AiVerbosity;
}

const defaultSettings: Settings = {
  theme: "dark",
  searchRegion: "us",
  aiSummaryEnabled: true,
  aiVerbosity: "balanced",
};

const STORAGE_KEY = "askam-settings";

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => void;
  resetSettings: () => void;
  isLoaded: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined
);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setSettings({ ...defaultSettings, ...parsed });
        }
      } catch {
        console.warn("Failed to load settings from localStorage");
      }
      // Add a small delay for smoother skeleton-to-content transition
      await new Promise((resolve) => setTimeout(resolve, 300));
      setIsLoaded(true);
    };
    loadSettings();
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (!isLoaded) return;

    const body = document.body;

    if (settings.theme === "system") {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      body.classList.toggle("dark", isDark);
    } else {
      body.classList.toggle("dark", settings.theme === "dark");
    }
  }, [settings.theme, isLoaded]);

  const updateSettings = useCallback((updates: Partial<Settings>) => {
    setSettings((prev) => {
      const newSettings = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
      } catch {
        console.warn("Failed to save settings to localStorage");
      }
      return newSettings;
    });
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      console.warn("Failed to remove settings from localStorage");
    }
  }, []);

  return (
    <SettingsContext.Provider
      value={{ settings, updateSettings, resetSettings, isLoaded }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}

// Search regions available
export const SEARCH_REGIONS = [
  { code: "us", name: "United States" },
  { code: "gb", name: "United Kingdom" },
  { code: "ca", name: "Canada" },
  { code: "au", name: "Australia" },
  { code: "de", name: "Germany" },
  { code: "fr", name: "France" },
  { code: "es", name: "Spain" },
  { code: "it", name: "Italy" },
  { code: "jp", name: "Japan" },
  { code: "br", name: "Brazil" },
  { code: "in", name: "India" },
  { code: "ng", name: "Nigeria" },
] as const;
