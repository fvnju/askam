import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon, ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";

export default function AboutPage() {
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
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/20">
            <HugeiconsIcon
              icon={SparklesIcon}
              strokeWidth={2}
              className="h-8 w-8 text-primary-foreground"
            />
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            About Askam
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Reimagining search with the power of artificial intelligence
          </p>
        </div>

        {/* Mission Statement */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold">Our Mission</h2>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="text-muted-foreground leading-relaxed">
              At Askam, we believe that finding information should be
              effortless. Our mission is to transform the way people search the
              web by combining cutting-edge AI technology with intuitive design.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Instead of sifting through countless links, Askam delivers
              concise, AI-synthesized summaries that give you the answers you
              need—instantly. We&apos;re building a smarter, faster, and more
              human-centered search experience.
            </p>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold">Technology Stack</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <TechCard
              title="Next.js 16"
              description="React framework for production-grade web applications with server-side rendering and API routes."
              category="Frontend"
            />
            <TechCard
              title="Google Gemini"
              description="State-of-the-art AI model powering our intelligent search summaries and responses."
              category="AI"
            />
            <TechCard
              title="Serper API"
              description="High-performance search API delivering real-time web results from Google."
              category="Search"
            />
            <TechCard
              title="TypeScript"
              description="Type-safe JavaScript ensuring reliable and maintainable code across the application."
              category="Language"
            />
            <TechCard
              title="Tailwind CSS"
              description="Utility-first CSS framework for rapid, consistent, and responsive UI development."
              category="Styling"
            />
            <TechCard
              title="Shadcn/UI"
              description="Beautifully designed, accessible components built on Radix UI primitives."
              category="Components"
            />
          </div>
        </section>

        {/* Values */}
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold">Our Values</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <ValueCard
              title="Privacy First"
              description="Your searches stay private. We minimize data collection and never sell your information."
            />
            <ValueCard
              title="Speed Matters"
              description="Every millisecond counts. We optimize for the fastest possible search experience."
            />
            <ValueCard
              title="User Focused"
              description="We build features that genuinely help, not just features that look impressive."
            />
          </div>
        </section>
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

function TechCard({
  title,
  description,
  category,
}: {
  title: string;
  description: string;
  category: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/50">
      <div className="mb-1 text-xs font-medium text-primary">{category}</div>
      <h3 className="mb-1 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function ValueCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
