import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Logo } from "../Logo";
import { ThemeToggle } from "../ThemeToggle";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalPageShellProps = {
  eyebrow: string;
  title: string;
  summary: string;
  effectiveDate: string;
  sections: LegalSection[];
};

export const LEGAL_CONTACT_EMAILS = ["tejabudumuru3@gmail.com", "iamvamsi0@gmail.com"];

/** Renders every contact address as a mailto link: "a or b". */
export function ContactEmails() {
  return (
    <>
      {LEGAL_CONTACT_EMAILS.map((email, i) => (
        <span key={email}>
          {i > 0 && " or "}
          <a href={`mailto:${email}`}>{email}</a>
        </span>
      ))}
    </>
  );
}

/**
 * Shared layout for /privacy and /terms. Uses the same tokens, container width,
 * header and footer treatment as the landing page so legal pages stay on-brand
 * in both light and dark themes.
 */
export function LegalPageShell({ eyebrow, title, summary, effectiveDate, sections }: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip selection:bg-primary/20 selection:text-primary">
      {/* ── Navigation Bar (matches landing page) ── */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="group shrink-0" aria-label="BuildFlow Home">
            <Logo variant="nav" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border border-border bg-card text-foreground text-xs sm:text-sm font-medium hover:bg-muted transition-colors shadow-card"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ── Page Hero ── */}
      <section className="border-b border-border bg-card/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">{summary}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Effective {effectiveDate}
          </p>
        </div>
      </section>

      {/* ── Body: TOC + Content ── */}
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <aside className="hidden lg:block lg:col-span-3">
          <nav className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-card" aria-label="On this page">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">On this page</p>
            <ol className="space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <span className="text-primary font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="lg:col-span-9 space-y-6">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card"
            >
              <h2 className="flex items-baseline gap-3 text-lg sm:text-xl font-bold tracking-tight text-foreground">
                <span className="text-sm font-semibold text-primary tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-4 space-y-4 text-sm sm:text-[15px] leading-relaxed text-muted-foreground [&_strong]:text-foreground [&_strong]:font-semibold [&_a]:text-primary [&_a]:font-medium hover:[&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:marker:text-primary [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-xs [&_code]:text-foreground">
                {s.content}
              </div>
            </section>
          ))}
        </article>
      </main>

      {/* ── Footer baseline (matches landing footer) ── */}
      <footer className="border-t border-border bg-card/40 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 BuildFlow Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <a href={`mailto:${LEGAL_CONTACT_EMAILS.join(",")}`} className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
