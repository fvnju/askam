import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon, ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-muted-foreground">
            Last updated: December 23, 2024
          </p>
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to Askam. We respect your privacy and are committed to
              protecting your personal data. This privacy policy explains how we
              collect, use, and safeguard your information when you use our
              AI-powered search service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              2. Information We Collect
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Search Queries</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We collect the search queries you enter to provide relevant
                  search results and AI-generated summaries. Search history may
                  be stored locally in your browser for convenience.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Usage Data</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may collect anonymized usage data such as page views,
                  interaction patterns, and feature usage to improve our
                  service.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Device Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Basic device information like browser type, operating system,
                  and screen resolution may be collected for optimization
                  purposes.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>To provide and maintain our search service</li>
              <li>To generate AI-powered summaries and responses</li>
              <li>To improve and personalize your experience</li>
              <li>To analyze usage patterns and optimize performance</li>
              <li>To detect and prevent abuse or misuse</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              4. Third-Party Services
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use the following third-party services to provide our
              functionality:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                <strong>Search API providers</strong> - To fetch web search
                results
              </li>
              <li>
                <strong>AI model providers</strong> - To generate intelligent
                summaries
              </li>
              <li>
                <strong>Analytics services</strong> - To understand usage
                patterns
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              These providers have their own privacy policies governing their
              use of data.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">5. Data Retention</h2>
            <p className="text-muted-foreground leading-relaxed">
              Search history is stored locally in your browser and can be
              cleared at any time. Server-side logs are retained for a limited
              period for debugging and security purposes, after which they are
              automatically deleted.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Access your personal data</li>
              <li>Request deletion of your data</li>
              <li>Clear your local search history</li>
              <li>Opt out of analytics tracking</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">7. Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We implement appropriate security measures to protect your data,
              including encryption in transit and secure server infrastructure.
              However, no method of transmission over the internet is 100%
              secure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              8. Changes to This Policy
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this privacy policy from time to time. We will
              notify you of any significant changes by posting the new policy on
              this page with an updated revision date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">9. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this privacy policy or our
              practices, please contact us at{" "}
              <a
                href="mailto:privacy@askam.ai"
                className="text-primary hover:underline"
              >
                privacy@askam.ai
              </a>
              .
            </p>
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
                className="text-xs text-primary transition-colors hover:text-primary/80"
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
