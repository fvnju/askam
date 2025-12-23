"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  SparklesIcon,
  ArrowLeft01Icon,
  Moon02Icon,
  Sun03Icon,
  ComputerIcon,
  Globe02Icon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import {
  useSettings,
  SEARCH_REGIONS,
  Theme,
  AiVerbosity,
} from "@/lib/settings-context";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsPage() {
  const { settings, updateSettings, resetSettings, isLoaded } = useSettings();

  // Show skeleton loading state until settings are loaded from localStorage
  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-background">
        {/* Header skeleton */}
        <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-3 md:px-6">
            <div className="h-5 w-16 animate-pulse rounded bg-muted" />
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 animate-pulse rounded-lg bg-muted" />
              <div className="h-5 w-14 animate-pulse rounded bg-muted" />
            </div>
          </div>
        </header>

        {/* Content skeleton */}
        <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
          <div className="mb-8">
            <div className="h-9 w-32 animate-pulse rounded bg-muted" />
            <div className="mt-2 h-5 w-56 animate-pulse rounded bg-muted" />
          </div>

          <div className="space-y-8">
            {/* Appearance skeleton */}
            <section>
              <div className="mb-4 h-6 w-28 animate-pulse rounded bg-muted" />
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-2">
                    <div className="h-5 w-16 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-48 animate-pulse rounded bg-muted" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-9 w-20 animate-pulse rounded-lg bg-muted" />
                    <div className="h-9 w-20 animate-pulse rounded-lg bg-muted" />
                    <div className="h-9 w-20 animate-pulse rounded-lg bg-muted" />
                  </div>
                </div>
              </div>
            </section>

            {/* Search Preferences skeleton */}
            <section>
              <div className="mb-4 h-6 w-40 animate-pulse rounded bg-muted" />
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="h-9 w-9 animate-pulse rounded-lg bg-muted" />
                    <div className="space-y-2">
                      <div className="h-5 w-28 animate-pulse rounded bg-muted" />
                      <div className="h-4 w-56 animate-pulse rounded bg-muted" />
                    </div>
                  </div>
                  <div className="h-9 w-36 animate-pulse rounded-lg bg-muted" />
                </div>
              </div>
            </section>

            {/* AI Summary skeleton */}
            <section>
              <div className="mb-4 h-6 w-28 animate-pulse rounded bg-muted" />
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-3">
                    <div className="h-9 w-9 animate-pulse rounded-lg bg-muted" />
                    <div className="space-y-2">
                      <div className="h-5 w-28 animate-pulse rounded bg-muted" />
                      <div className="h-4 w-64 animate-pulse rounded bg-muted" />
                    </div>
                  </div>
                  <div className="h-6 w-11 animate-pulse rounded-full bg-muted" />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-3 md:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              strokeWidth={2}
              className="h-4 w-4"
            />
            <span className="text-sm">Back</span>
          </Link>
          <div className="flex-1" />
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
              <HugeiconsIcon
                icon={SparklesIcon}
                strokeWidth={2}
                className="h-4 w-4 text-primary-foreground"
              />
            </div>
            <span className="text-lg font-bold tracking-tight">askam</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-muted-foreground">
            Customize your search experience
          </p>
        </div>

        <div className="space-y-8">
          {/* Appearance */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">Appearance</h2>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-medium">Theme</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred color scheme
                  </p>
                </div>
                <div className="flex gap-2">
                  <ThemeButton
                    icon={Sun03Icon}
                    label="Light"
                    value="light"
                    current={settings.theme}
                    onClick={() => updateSettings({ theme: "light" })}
                  />
                  <ThemeButton
                    icon={Moon02Icon}
                    label="Dark"
                    value="dark"
                    current={settings.theme}
                    onClick={() => updateSettings({ theme: "dark" })}
                  />
                  <ThemeButton
                    icon={ComputerIcon}
                    label="System"
                    value="system"
                    current={settings.theme}
                    onClick={() => updateSettings({ theme: "system" })}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Search Preferences */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">Search Preferences</h2>
            <div className="rounded-xl border border-border bg-card divide-y divide-border">
              {/* Region */}
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <HugeiconsIcon
                      icon={Globe02Icon}
                      strokeWidth={2}
                      className="h-4 w-4 text-muted-foreground"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">Search Region</h3>
                    <p className="text-sm text-muted-foreground">
                      Set your preferred region for search results
                    </p>
                  </div>
                </div>
                <Select
                  value={settings.searchRegion}
                  onValueChange={(value) =>
                    updateSettings({ searchRegion: value ? value : undefined })
                  }
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SEARCH_REGIONS.map((region) => (
                      <SelectItem key={region.code} value={region.code}>
                        {region.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>

          {/* AI Summary */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">AI Summary</h2>
            <div className="rounded-xl border border-border bg-card divide-y divide-border">
              {/* Enable/Disable */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <HugeiconsIcon
                      icon={SparklesIcon}
                      strokeWidth={2}
                      className="h-4 w-4 text-muted-foreground"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">AI Summaries</h3>
                    <p className="text-sm text-muted-foreground">
                      Show AI-generated summaries for search results
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    updateSettings({
                      aiSummaryEnabled: !settings.aiSummaryEnabled,
                    })
                  }
                  className={cn(
                    "relative h-6 w-11 rounded-full transition-colors",
                    settings.aiSummaryEnabled ? "bg-primary" : "bg-muted"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                      settings.aiSummaryEnabled
                        ? "left-[calc(100%-1.375rem)]"
                        : "left-0.5"
                    )}
                  />
                </button>
              </div>

              {/* Verbosity */}
              {settings.aiSummaryEnabled && (
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-medium">Summary Length</h3>
                    <p className="text-sm text-muted-foreground">
                      How detailed should AI summaries be?
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <VerbosityButton
                      label="Concise"
                      value="concise"
                      current={settings.aiVerbosity}
                      onClick={() => updateSettings({ aiVerbosity: "concise" })}
                    />
                    <VerbosityButton
                      label="Balanced"
                      value="balanced"
                      current={settings.aiVerbosity}
                      onClick={() =>
                        updateSettings({ aiVerbosity: "balanced" })
                      }
                    />
                    <VerbosityButton
                      label="Detailed"
                      value="detailed"
                      current={settings.aiVerbosity}
                      onClick={() =>
                        updateSettings({ aiVerbosity: "detailed" })
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Reset */}
          <section>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-medium">Reset Settings</h3>
                  <p className="text-sm text-muted-foreground">
                    Restore all settings to their default values
                  </p>
                </div>
                <button
                  onClick={resetSettings}
                  className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Reset to Defaults
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background/50">
        <div className="mx-auto max-w-4xl px-4 py-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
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
        </div>
      </footer>
    </main>
  );
}

function ThemeButton({
  icon,
  label,
  value,
  current,
  onClick,
}: {
  icon: typeof Sun03Icon;
  label: string;
  value: Theme;
  current: Theme;
  onClick: () => void;
}) {
  const isActive = current === value;
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground hover:text-foreground"
      )}
    >
      <HugeiconsIcon icon={icon} strokeWidth={2} className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

function VerbosityButton({
  label,
  value,
  current,
  onClick,
}: {
  label: string;
  value: AiVerbosity;
  current: AiVerbosity;
  onClick: () => void;
}) {
  const isActive = current === value;
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}
