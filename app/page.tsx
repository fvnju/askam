"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  SparklesIcon,
  ArrowRight01Icon,
  Mic01Icon,
  Image01Icon,
  Globe02Icon,
  FlashIcon,
  AiBrain01Icon,
  CubeIcon,
  ArrowRight02Icon,
  Clock01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import {
  useSearchShortcuts,
  getSearchHistory,
  addToSearchHistory,
  removeFromSearchHistory,
  type SearchHistoryItem,
} from "@/lib/hooks/use-search";
import Link from "next/link";

const suggestedPrompts = [
  {
    icon: AiBrain01Icon,
    title: "Explain quantum computing",
    description: "in simple terms",
  },
  {
    icon: FlashIcon,
    title: "Generate startup ideas",
    description: "for AI applications",
  },
  {
    icon: Globe02Icon,
    title: "What are the latest",
    description: "tech trends in 2024",
  },
  {
    icon: CubeIcon,
    title: "Compare React vs Vue",
    description: "for web development",
  },
];

export default function Page() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const popoverRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);

  // Load search history on mount
  useEffect(() => {
    setMounted(true);
    setSearchHistory(getSearchHistory());
  }, []);

  // Setup keyboard shortcuts
  useSearchShortcuts({
    inputRef,
    onSearch: (q) => handleSearch(q),
  });

  const handleSearch = useCallback(
    (searchQuery: string) => {
      if (searchQuery.trim()) {
        addToSearchHistory(searchQuery.trim());
        popoverRef.current?.hidePopover();
        router.push(`/results?q=${encodeURIComponent(searchQuery.trim())}`);
      }
    },
    [router]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  const handlePromptClick = (prompt: string) => {
    handleSearch(prompt);
  };

  const handleHistoryClick = (historyQuery: string) => {
    setQuery(historyQuery);
    handleSearch(historyQuery);
  };

  const handleRemoveHistory = (e: React.MouseEvent, historyQuery: string) => {
    e.stopPropagation();
    removeFromSearchHistory(historyQuery);
    setSearchHistory(getSearchHistory());
  };

  const handleFocus = () => {
    setIsFocused(true);
    const history = getSearchHistory();
    setSearchHistory(history);
    // Small delay to ensure click event doesn't immediately close the popover
    if (history.length > 0 && !query) {
      setTimeout(() => {
        popoverRef.current?.showPopover();
      }, 10);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
            <HugeiconsIcon
              icon={SparklesIcon}
              strokeWidth={2}
              className="h-4 w-4 text-primary-foreground"
            />
          </div>
          <span className="text-lg font-bold tracking-tight">askam</span>
        </div>
        <nav className="flex items-center gap-2">
          <Link href="/about">
            <Button variant="ghost" size="sm">
              About
            </Button>
          </Link>
          <Link href="/settings">
            <Button variant="ghost" size="sm">
              Settings
            </Button>
          </Link>
          {/* <Button variant="default" size="sm" className="gap-1.5">
            Sign in
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              strokeWidth={2}
              className="h-3 w-3"
            />
          </Button> */}
        </nav>
      </header>

      {/* Main content */}
      <div className="relative z-10 flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4 pb-20">
        {/* Hero section */}
        <div
          className={cn(
            "mb-8 text-center transition-all duration-700",
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            <span className="text-foreground">Search smarter with</span>
            <br />
            <span className="animate-text-shimmer bg-[linear-gradient(90deg,oklch(0.55_0.18_47)_0%,oklch(0.55_0.18_47)_35%,oklch(0.85_0.15_47)_50%,oklch(0.55_0.18_47)_65%,oklch(0.55_0.18_47)_100%)] bg-size-[300%_100%] bg-clip-text text-transparent">
              AI-assisted search
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-base text-muted-foreground md:text-lg">
            Get instant, intelligent responses powered by advanced AI.
            <br className="hidden sm:block" />
            Ask anything and discover more.
          </p>
        </div>

        {/* Search container */}
        <div
          className={cn(
            "w-full max-w-2xl transition-all delay-150 duration-700",
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <form onSubmit={handleSubmit} className="relative">
            {/* Search input wrapper */}
            <div
              className={cn(
                "group relative rounded-2xl border transition-all duration-300",
                isFocused
                  ? "border-primary/50 bg-card shadow-xl shadow-primary/10"
                  : "border-border bg-card/50 shadow-lg shadow-black/5 hover:border-primary/30 hover:bg-card/70"
              )}
            >
              <div className="relative flex items-center gap-3 p-3 md:p-4">
                {/* Search icon */}
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300",
                    isFocused
                      ? "bg-muted text-primary shadow-sm"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <HugeiconsIcon
                    icon={Search01Icon}
                    strokeWidth={2}
                    className="h-5 w-5"
                  />
                </div>

                {/* Input field */}
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onClick={handleFocus}
                  // onFocus={(e) => {
                  //   e.preventDefault();
                  // }}
                  onBlur={handleBlur}
                  placeholder="Search the web..."
                  className="h-10 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground/60 md:text-lg"
                />

                {/* Keyboard shortcut hint */}
                {!isFocused && !query && (
                  <div className="hidden items-center gap-1 sm:flex mr-2">
                    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground leading-none aspect-square flex items-center justify-center">
                      /
                    </kbd>
                    <span className="text-xs text-muted-foreground">
                      to search
                    </span>
                  </div>
                )}
              </div>

              {/* Search history popover */}
              {/* <dialog
                ref={popoverRef}
                popover="auto"
                id="search-history-popover"
                className="m-0 mt-2 w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-xl border border-border bg-card shadow-xl backdrop:bg-transparent"
                style={{
                  position: "absolute",
                  inset: "unset",
                  top: "anchor(bottom)",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              >
                {searchHistory.length > 0 && (
                  <>
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        Recent searches
                      </span>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {searchHistory.map((item, index) => (
                        <div
                          key={index}
                          onClick={() => handleHistoryClick(item.query)}
                          className="group flex w-full items-center gap-3 px-3 py-2.5 text-left cursor-pointer transition-colors hover:bg-muted"
                        >
                          <HugeiconsIcon
                            icon={Clock01Icon}
                            strokeWidth={2}
                            className="h-4 w-4 shrink-0 text-muted-foreground"
                          />
                          <span className="flex-1 truncate text-sm text-foreground">
                            {item.query}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleRemoveHistory(e, item.query)}
                            className="shrink-0 rounded p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-background hover:text-foreground group-hover:opacity-100"
                          >
                            <HugeiconsIcon
                              icon={Cancel01Icon}
                              strokeWidth={2}
                              className="h-3.5 w-3.5"
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </dialog> */}
            </div>
          </form>

          {/* Quick action chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-muted-foreground">Try:</span>
            {["What is AI?", "Best restaurants near me", "Summarize news"].map(
              (chip) => (
                <button
                  key={chip}
                  onClick={() => handlePromptClick(chip)}
                  className="rounded-full border border-border bg-card/30 px-3 py-1.5 text-xs text-muted-foreground transition-all hover:border-primary/30 hover:bg-card/60 hover:text-foreground"
                >
                  {chip}
                </button>
              )
            )}
          </div>
        </div>

        {/* Suggested prompts grid */}
        <div
          className={cn(
            "mt-12 grid w-full max-w-3xl grid-cols-1 gap-3 transition-all delay-300 duration-700 sm:grid-cols-2",
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {suggestedPrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() =>
                handlePromptClick(`${prompt.title} ${prompt.description}`)
              }
              className="group flex items-center gap-3 rounded-xl border border-border bg-card/30 p-4 text-left transition-all hover:border-primary/30 hover:bg-card/60 hover:shadow-lg hover:shadow-black/5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <HugeiconsIcon
                  icon={prompt.icon}
                  strokeWidth={2}
                  className="h-5 w-5"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {prompt.title}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {prompt.description}
                </p>
              </div>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                strokeWidth={2}
                className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-1 group-hover:text-primary group-hover:opacity-100"
              />
            </button>
          ))}
        </div>

        {/* Keyboard shortcuts hint */}
        <div
          className={cn(
            "mt-8 hidden items-center justify-center gap-4 text-xs text-muted-foreground sm:flex transition-all delay-500 duration-700",
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <div className="flex items-center gap-1.5">
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium">
              /
            </kbd>
            <span>Focus search</span>
          </div>

          <div className="flex items-center gap-1.5">
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium">
              Esc
            </kbd>
            <span>Clear focus</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 z-10 border-t border-border/50 bg-background/50 backdrop-blur-sm">
        <div className="flex flex-col items-center justify-between gap-2 px-6 py-4 sm:flex-row md:px-12">
          <p className="text-xs text-muted-foreground">
            © 2025 Askam. Powered by AI.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
