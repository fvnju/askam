"use client";

import { useState, useEffect, Suspense, useRef, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  SparklesIcon,
  ArrowRight01Icon,
  Mic01Icon,
  Image01Icon,
  ArrowRight02Icon,
  Link01Icon,
  Copy01Icon,
  ThumbsUpIcon,
  ThumbsDownIcon,
  RefreshIcon,
  Share01Icon,
  Tick02Icon,
  Globe02Icon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  Loading01Icon,
} from "@hugeicons/core-free-icons";
import type {
  SearchResponse,
  OrganicResult,
  RelatedSearch,
} from "@/lib/types/search";
import { useSearchShortcuts, addToSearchHistory } from "@/lib/hooks/use-search";
import { useSettings } from "@/lib/settings-context";

// Extract domain from URL
function extractDomain(url: string): string {
  try {
    const domain = new URL(url).hostname.replace("www.", "");
    return domain;
  } catch {
    return url;
  }
}

// Get favicon URL for a domain
function getFaviconUrl(url: string): string {
  const domain = extractDomain(url);
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(query);
  const [isFocused, setIsFocused] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { settings, isLoaded } = useSettings();

  // Search data state
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchData, setSearchData] = useState<SearchResponse | null>(null);

  // AI Summary state
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSummary, setAiSummary] = useState("");
  const [aiSources, setAiSources] = useState<
    Array<{
      index: number;
      title: string;
      url: string;
      domain: string;
    }>
  >([]);
  const [summaryComplete, setSummaryComplete] = useState(false);

  // People Also Ask state
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(
    new Set()
  );

  // Setup keyboard shortcuts
  useSearchShortcuts({
    inputRef,
    onSearch: (q) => {
      if (q.trim()) {
        addToSearchHistory(q.trim());
        router.push(`/results?q=${encodeURIComponent(q.trim())}`);
      }
    },
  });

  // Save initial query to history
  useEffect(() => {
    if (query) {
      addToSearchHistory(query);
    }
  }, [query]);

  // Fetch search results and then generate AI summary
  useEffect(() => {
    if (!query || !isLoaded) return;

    const fetchAndSummarize = async () => {
      setIsLoading(true);
      setError(null);
      setAiSummary("");
      setAiSources([]);
      setSummaryComplete(false);

      try {
        // Step 1: Fetch search results from Serper
        const searchResponse = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`
        );

        if (!searchResponse.ok) {
          throw new Error("Failed to fetch search results");
        }

        const data: SearchResponse = await searchResponse.json();
        setSearchData(data);
        setIsLoading(false);

        // Step 2: Stream AI summary (only if enabled in settings)
        if (settings.aiSummaryEnabled) {
          setIsGenerating(true);

          const aiResponse = await fetch("/api/ai/summarize", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              query,
              searchResults: data,
              verbosity: settings.aiVerbosity,
            }),
          });

          if (!aiResponse.ok) {
            throw new Error("Failed to generate summary");
          }

          // Parse sources from header (base64 encoded)
          const sourcesHeader = aiResponse.headers.get("X-Sources");
          if (sourcesHeader) {
            try {
              const decoded = atob(sourcesHeader);
              setAiSources(JSON.parse(decoded));
            } catch {
              console.warn("Failed to parse sources header");
            }
          }

          // Stream the response (plain text stream from @google/genai)
          const reader = aiResponse.body?.getReader();
          const decoder = new TextDecoder();

          if (!reader) {
            throw new Error("No response body");
          }

          let fullText = "";

          while (true) {
            const { done, value } = await reader.read();

            if (done) {
              break;
            }

            // Direct text stream - no special parsing needed
            const chunk = decoder.decode(value, { stream: true });
            fullText += chunk;
            setAiSummary(fullText);
          }

          setSummaryComplete(true);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
        setIsGenerating(false);
      }
    };

    fetchAndSummarize();
  }, [query, isLoaded, settings.aiSummaryEnabled, settings.aiVerbosity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addToSearchHistory(searchQuery.trim());
      router.push(`/results?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(
      aiSummary.replace(/\*\*/g, "").replace(/\[\d+\]/g, "")
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleQuestion = (index: number) => {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  // Format summary with styling
  const formatSummary = (text: string) => {
    return text
      .replace(
        /\*\*(.*?)\*\*/g,
        '<strong class="text-foreground font-semibold">$1</strong>'
      )
      .replace(
        /\[(\d+)\]/g,
        '<sup class="ml-0.5 cursor-pointer text-primary hover:underline">[$1]</sup>'
      )
      .replace(
        /\[Source: (.*?)\]/g,
        '<span class="text-xs text-muted-foreground">— $1</span>'
      );
  };

  if (!query) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">No search query provided</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header with search bar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 md:px-6">
          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80 cursor-pointer"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
              <HugeiconsIcon
                icon={SparklesIcon}
                strokeWidth={2}
                className="h-4 w-4 text-primary-foreground"
              />
            </div>
            <span className="hidden text-lg font-bold tracking-tight sm:block">
              askam
            </span>
          </button>

          {/* Search bar */}
          <form onSubmit={handleSubmit} className="flex-1">
            <div
              className={cn(
                "group relative rounded-xl border transition-all duration-200",
                isFocused
                  ? "border-primary/50 bg-card shadow-lg shadow-primary/5"
                  : "border-border bg-card/50 hover:border-primary/30 hover:bg-card/70"
              )}
            >
              <div className="flex items-center gap-2 px-3 py-2">
                <HugeiconsIcon
                  icon={Search01Icon}
                  strokeWidth={2}
                  className={cn(
                    "h-4 w-4 shrink-0 transition-colors",
                    isFocused ? "text-primary" : "text-muted-foreground"
                  )}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Search..."
                  className="h-8 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                />
              </div>
            </div>
          </form>

          {/* Header actions */}
          <nav className="flex shrink-0 items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex cursor-pointer"
              onClick={() => router.push("/settings")}
            >
              Settings
            </Button>
            {/* <Button variant="default" size="sm" className="gap-1.5">
              Sign in
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                strokeWidth={2}
                className="h-3 w-3"
              />
            </Button> */}
          </nav>
        </div>
      </header>

      {/* Main content */}
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
        {/* Loading state */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <HugeiconsIcon
              icon={Loading01Icon}
              strokeWidth={2}
              className="h-8 w-8 animate-spin text-primary"
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Searching for &quot;{query}&quot;...
            </p>
          </div>
        )}

        {/* Error state */}
        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-destructive">{error}</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => window.location.reload()}
            >
              Try again
            </Button>
          </div>
        )}

        {/* Results */}
        {searchData && !isLoading && (
          <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
            {/* Left column - Results */}
            <div className="space-y-6">
              {/* AI Summary Section - only show if enabled */}
              {!isLoaded ? (
                // Skeleton loader while settings load
                <section className="overflow-hidden rounded-xl border border-border bg-card">
                  <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-muted" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                      <div className="h-3 w-48 animate-pulse rounded bg-muted" />
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 w-full animate-pulse rounded bg-muted" />
                    <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-4/6 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-full animate-pulse rounded bg-muted" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                  </div>
                </section>
              ) : settings.aiSummaryEnabled ? (
                <section className="overflow-hidden rounded-xl border border-border bg-card">
                  {/* Summary header */}
                  <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <HugeiconsIcon
                        icon={SparklesIcon}
                        strokeWidth={2}
                        className="h-4 w-4 text-primary"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-sm font-semibold">AI Summary</h2>
                      <p className="truncate text-xs text-muted-foreground">
                        Generated response for &quot;{query}&quot;
                      </p>
                    </div>
                    {isGenerating && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                        <span className="text-xs text-muted-foreground">
                          Generating...
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Summary content */}
                  <div className="p-4">
                    {/* Skeleton loading state */}
                    {isGenerating && !aiSummary && (
                      <div className="space-y-3 animate-pulse">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary/30" />
                          <div className="h-4 w-3/4 rounded bg-muted" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 w-full rounded bg-muted" />
                          <div className="h-3 w-5/6 rounded bg-muted" />
                          <div className="h-3 w-4/5 rounded bg-muted" />
                        </div>
                        <div className="space-y-2 pt-2">
                          <div className="h-3 w-full rounded bg-muted" />
                          <div className="h-3 w-3/4 rounded bg-muted" />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <div className="h-6 w-20 rounded-full bg-muted" />
                          <div className="h-6 w-24 rounded-full bg-muted" />
                          <div className="h-6 w-16 rounded-full bg-muted" />
                        </div>
                      </div>
                    )}

                    {/* Actual content */}
                    {aiSummary && (
                      <div className="prose prose-sm prose-neutral dark:prose-invert max-w-none">
                        <div
                          className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground"
                          dangerouslySetInnerHTML={{
                            __html: formatSummary(aiSummary),
                          }}
                        />
                        {isGenerating && (
                          <span className="inline-block h-4 w-0.5 animate-pulse bg-primary ml-0.5" />
                        )}
                      </div>
                    )}

                    {/* Sources */}
                    {summaryComplete && aiSources.length > 0 && (
                      <div className="mt-4 border-t border-border pt-4">
                        <div className="mb-2 flex items-center gap-2">
                          <HugeiconsIcon
                            icon={Globe02Icon}
                            strokeWidth={2}
                            className="h-3.5 w-3.5 text-muted-foreground"
                          />
                          <span className="text-xs font-medium text-muted-foreground">
                            Sources
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {aiSources.map((source) => (
                            <a
                              key={source.index}
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                              <img
                                src={getFaviconUrl(source.url)}
                                alt=""
                                className="h-3.5 w-3.5 rounded-sm"
                              />
                              <span className="max-w-[100px] truncate">
                                {source.domain}
                              </span>
                              <span className="text-primary/70">
                                [{source.index}]
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Summary actions */}
                  <div className="flex items-center gap-2 border-t border-border px-4 py-2">
                    <Button
                      variant="ghost"
                      size="xs"
                      className={cn(
                        "gap-1.5",
                        copied ? "text-green-500" : "text-muted-foreground"
                      )}
                      onClick={handleCopy}
                    >
                      <HugeiconsIcon
                        icon={copied ? Tick02Icon : Copy01Icon}
                        strokeWidth={2}
                        className="h-3.5 w-3.5"
                      />
                      {copied ? "Copied!" : "Copy"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      className="gap-1.5 text-muted-foreground"
                    >
                      <HugeiconsIcon
                        icon={RefreshIcon}
                        strokeWidth={2}
                        className="h-3.5 w-3.5"
                      />
                      Regenerate
                    </Button>
                    <div className="ml-auto flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        className="text-muted-foreground hover:text-green-500"
                      >
                        <HugeiconsIcon
                          icon={ThumbsUpIcon}
                          strokeWidth={2}
                          className="h-3.5 w-3.5"
                        />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        className="text-muted-foreground hover:text-red-500"
                      >
                        <HugeiconsIcon
                          icon={ThumbsDownIcon}
                          strokeWidth={2}
                          className="h-3.5 w-3.5"
                        />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <HugeiconsIcon
                          icon={Share01Icon}
                          strokeWidth={2}
                          className="h-3.5 w-3.5"
                        />
                      </Button>
                    </div>
                  </div>
                </section>
              ) : null}

              {/* People Also Ask */}
              {searchData.peopleAlsoAsk &&
                searchData.peopleAlsoAsk.length > 0 && (
                  <section>
                    <h2 className="mb-3 text-sm font-medium text-muted-foreground">
                      People also ask
                    </h2>
                    <div className="overflow-hidden rounded-xl border border-border bg-card">
                      {searchData.peopleAlsoAsk
                        .slice(0, 4)
                        .map((paa, index) => (
                          <div
                            key={index}
                            className={cn(
                              "border-border",
                              index !== 0 && "border-t"
                            )}
                          >
                            <button
                              onClick={() => toggleQuestion(index)}
                              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50"
                            >
                              <span className="text-sm font-medium">
                                {paa.question}
                              </span>
                              <HugeiconsIcon
                                icon={
                                  expandedQuestions.has(index)
                                    ? ArrowUp01Icon
                                    : ArrowDown01Icon
                                }
                                strokeWidth={2}
                                className="h-4 w-4 shrink-0 text-muted-foreground"
                              />
                            </button>
                            {expandedQuestions.has(index) && (
                              <div className="border-t border-border bg-muted/30 px-4 py-3">
                                <p className="mb-2 text-sm text-muted-foreground">
                                  {paa.snippet}
                                </p>
                                <a
                                  href={paa.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                                >
                                  <span>{paa.title}</span>
                                  <HugeiconsIcon
                                    icon={ArrowRight01Icon}
                                    strokeWidth={2}
                                    className="h-3 w-3"
                                  />
                                </a>
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  </section>
                )}

              {/* Search Results */}
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-medium text-muted-foreground">
                    Web Results
                  </h2>
                  <span className="text-xs text-muted-foreground">
                    About {searchData.organic?.length || 0} results
                  </span>
                </div>

                <div className="space-y-1">
                  {searchData.organic?.map((result: OrganicResult) => (
                    <article
                      key={result.position}
                      className="group rounded-lg border border-transparent p-4 transition-all hover:border-border hover:bg-card/50"
                    >
                      {/* URL breadcrumb */}
                      <div className="mb-1.5 flex items-center gap-2">
                        <img
                          src={getFaviconUrl(result.link)}
                          alt=""
                          className="h-4 w-4 rounded-sm"
                        />
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span>{extractDomain(result.link)}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <a
                        href={result.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mb-1 block text-base font-medium text-primary hover:underline"
                      >
                        {result.title}
                      </a>

                      {/* Date if available */}
                      {result.date && (
                        <p className="mb-1 text-xs text-muted-foreground">
                          {result.date}
                        </p>
                      )}

                      {/* Snippet */}
                      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {result.snippet}
                      </p>

                      {/* Sitelinks */}
                      {result.sitelinks && result.sitelinks.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                          {result.sitelinks.slice(0, 4).map((link, i) => (
                            <a
                              key={i}
                              href={link.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-primary hover:underline"
                            >
                              {link.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            </div>

            {/* Right column - Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-4">
                {/* Knowledge Graph Card */}
                {searchData.knowledgeGraph && (
                  <div className="overflow-hidden rounded-xl border border-border bg-card">
                    {searchData.knowledgeGraph.imageUrl && (
                      <img
                        src={searchData.knowledgeGraph.imageUrl}
                        alt={searchData.knowledgeGraph.title}
                        className="aspect-video w-full object-cover"
                      />
                    )}
                    <div className="p-4">
                      <h3 className="text-lg font-semibold">
                        {searchData.knowledgeGraph.title}
                      </h3>
                      {searchData.knowledgeGraph.type && (
                        <p className="mb-2 text-xs text-muted-foreground">
                          {searchData.knowledgeGraph.type}
                        </p>
                      )}
                      {searchData.knowledgeGraph.description && (
                        <p className="mb-3 text-sm text-muted-foreground line-clamp-3">
                          {searchData.knowledgeGraph.description}
                        </p>
                      )}
                      {searchData.knowledgeGraph.website && (
                        <a
                          href={searchData.knowledgeGraph.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          <HugeiconsIcon
                            icon={Link01Icon}
                            strokeWidth={2}
                            className="h-3.5 w-3.5"
                          />
                          Visit website
                        </a>
                      )}
                      {searchData.knowledgeGraph.attributes && (
                        <div className="mt-3 space-y-1.5 border-t border-border pt-3">
                          {Object.entries(searchData.knowledgeGraph.attributes)
                            .slice(0, 4)
                            .map(([key, value]) => (
                              <div key={key} className="text-xs">
                                <span className="text-muted-foreground">
                                  {key}:{" "}
                                </span>
                                <span className="text-foreground">{value}</span>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Related searches */}
                {searchData.relatedSearches &&
                  searchData.relatedSearches.length > 0 && (
                    <div className="rounded-xl border border-border bg-card p-4">
                      <h3 className="mb-3 text-sm font-semibold">
                        Related searches
                      </h3>
                      <div className="space-y-1">
                        {searchData.relatedSearches
                          .slice(0, 8)
                          .map((related: RelatedSearch, index: number) => (
                            <button
                              key={index}
                              onClick={() => {
                                setSearchQuery(related.query);
                                router.push(
                                  `/results?q=${encodeURIComponent(
                                    related.query
                                  )}`
                                );
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                              <HugeiconsIcon
                                icon={Search01Icon}
                                strokeWidth={2}
                                className="h-3.5 w-3.5 shrink-0 opacity-50"
                              />
                              <span className="truncate">{related.query}</span>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-border/50 bg-background/50">
        <div className="mx-auto max-w-6xl px-4 py-4 md:px-6">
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
              <a
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Help
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
