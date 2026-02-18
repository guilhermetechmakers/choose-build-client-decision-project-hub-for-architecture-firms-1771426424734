import { Link } from 'react-router-dom';
import { ArrowRight, FileCheck, MessageSquare, LayoutTemplate } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: FileCheck,
    title: 'Decision Log',
    description: 'Structured decision cards with options, cost deltas, and audit-ready approvals.',
  },
  {
    icon: MessageSquare,
    title: 'Contextual Messaging',
    description: 'Threads tied to decisions, files, and tasks—no more scattered email.',
  },
  {
    icon: LayoutTemplate,
    title: 'Templates & Workflows',
    description: 'Reusable project and decision templates to scale delivery.',
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border bg-gradient-to-b from-card to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgb(var(--primary)/0.15),transparent)]" />
        <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="text-xl font-semibold text-primary">
            Choose & Build
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Log in
            </Link>
            <Button variant="primary" asChild>
              <Link to="/signup">Get started</Link>
            </Button>
          </div>
        </nav>
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Client decisions and project hub for{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              architecture firms
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Centralize project management, structured decision-making, and audit-ready records from
            kickoff through handover. Reduce scope creep and approval latency with a single
            source-of-truth.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="primary" size="lg" className="gap-2" asChild>
              <Link to="/signup">
                Start free trial
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/help">See how it works</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Features - Bento-style grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
        <p className="mt-2 text-muted-foreground">
          Decision-first UX with cost deltas, recommendations, and legal-grade versioning.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, i) => (
            <div
              key={title}
              className={cn(
                'rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:shadow-card-hover',
                i === 0 && 'sm:col-span-2 lg:col-span-1'
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold">Ready to streamline client decisions?</h2>
          <p className="mt-2 text-muted-foreground">
            Join architecture firms using Choose & Build for audit-ready approvals and smoother
            delivery.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="primary" size="lg" asChild>
              <Link to="/signup">Start free trial</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link to="/help">Contact sales</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm text-muted-foreground">
          <span>© Choose & Build. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
            <Link to="/cookies" className="hover:text-foreground">Cookies</Link>
            <Link to="/help" className="hover:text-foreground">Help</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
