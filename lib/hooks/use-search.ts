"use client";

import { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

interface UseSearchShortcutsOptions {
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onSearch?: (query: string) => void;
}

export function useSearchShortcuts(options: UseSearchShortcutsOptions = {}) {
  const router = useRouter();
  const { inputRef, onSearch } = options;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // "/" to focus search input
      if (e.key === "/" && !isInputFocused()) {
        e.preventDefault();
        inputRef?.current?.focus();
      }

      // Escape to blur search input
      if (e.key === "Escape" && inputRef?.current) {
        inputRef.current.blur();
      }

      // Cmd/Ctrl + K to focus search
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef?.current?.focus();
      }

      // Cmd/Ctrl + Enter to feel lucky (go to first result)
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && onSearch) {
        e.preventDefault();
        const query = inputRef?.current?.value;
        if (query) {
          onSearch(query);
        }
      }
    },
    [inputRef, onSearch]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}

function isInputFocused(): boolean {
  const activeElement = document.activeElement;
  return (
    activeElement instanceof HTMLInputElement ||
    activeElement instanceof HTMLTextAreaElement ||
    activeElement?.getAttribute("contenteditable") === "true"
  );
}

// Search history management
const HISTORY_KEY = "askam_search_history";
const MAX_HISTORY_ITEMS = 10;

export interface SearchHistoryItem {
  query: string;
  timestamp: number;
}

export function getSearchHistory(): SearchHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addToSearchHistory(query: string): void {
  if (typeof window === "undefined" || !query.trim()) return;

  try {
    const history = getSearchHistory();
    
    // Remove duplicate if exists
    const filtered = history.filter(
      (item) => item.query.toLowerCase() !== query.toLowerCase()
    );

    // Add new item at the beginning
    const newHistory: SearchHistoryItem[] = [
      { query: query.trim(), timestamp: Date.now() },
      ...filtered,
    ].slice(0, MAX_HISTORY_ITEMS);

    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch {
    // Ignore localStorage errors
  }
}

export function clearSearchHistory(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore localStorage errors
  }
}

export function removeFromSearchHistory(query: string): void {
  if (typeof window === "undefined") return;
  try {
    const history = getSearchHistory();
    const filtered = history.filter(
      (item) => item.query.toLowerCase() !== query.toLowerCase()
    );
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  } catch {
    // Ignore localStorage errors
  }
}
