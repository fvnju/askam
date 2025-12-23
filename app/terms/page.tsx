import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon, ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p className="mt-2 text-muted-foreground">
            Last updated: December 23, 2024
          </p>
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing or using Askam, you agree to be bound by these Terms
              of Service. If you do not agree to these terms, please do not use
              our service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              2. Description of Service
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Askam provides an AI-powered search tool that synthesizes web
              information into summaries. Our service is provided "as is" and is
              intended for informational purposes only.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">3. User Conduct</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You agree not to use Askam for any unlawful purpose or in a way
              that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Violates any local, state, or international law</li>
              <li>Infringes on the intellectual property rights of others</li>
              <li>
                Attempts to interfere with the proper functioning of the service
              </li>
              <li>
                Uses automated systems (bots, spiders) without authorization
              </li>
              <li>
                Generates or distributes harmful, offensive, or discriminatory
                content
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              4. Intellectual Property
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The interface, design, and software of Askam are protected by
              intellectual property laws. You are granted a limited,
              non-exclusive license to use the service for personal,
              non-commercial use.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              5. Disclaimer of Warranties
            </h2>
            <p className="text-muted-foreground leading-relaxed italic">
              AI-generated content may be inaccurate or incomplete. We do not
              guarantee the accuracy, reliability, or timeliness of any
              information provided through our service. Use of the service is at
              your own risk.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              6. Limitation of Liability
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              To the maximum extent permitted by law, Askam shall not be liable
              for any indirect, incidental, special, or consequential damages
              resulting from the use or inability to use the service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">7. Termination</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to suspend or terminate your access to the
              service at any time, for any reason, without notice.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">8. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These terms are governed by the laws of the jurisdiction in which
              the service operator is located, without regard to conflict of law
              principles.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">9. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update these terms periodically. Continued use of the
              service after changes are posted constitutes acceptance of the new
              terms.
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
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-primary transition-colors hover:text-primary/80"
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
