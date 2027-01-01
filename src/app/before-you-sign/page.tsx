import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, Check, FileSearch, LockKeyhole, Mail, ShieldAlert, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Before You Sign",
  description: "A practical pre-signature review of contract terms, auto-renewals, price increases, minimum commitments and supplier questions. $49 per contract.",
  alternates: { canonical: "/before-you-sign" },
};

const checks = [
  { icon: CalendarClock, title: "Renewal and cancellation deadlines", description: "When the agreement starts, when it renews automatically, and how much notice you must give to exit." },
  { icon: TrendingUp, title: "Price changes", description: "Whether the supplier can increase the price, when it can happen, and what conditions or notice apply." },
  { icon: LockKeyhole, title: "Minimum commitments and lock-ins", description: "Minimum term, seats or quantities, early-exit terms, and the estimated total commitment." },
  { icon: Mail, title: "Questions and requested changes", description: "A concise, ready-to-send supplier email covering unclear or commercially risky terms." },
];

export default function BeforeYouSignPage() {
  return (
    <>
      <PageHero
        eyebrow="Before You Sign"
        title="About to sign or renew? Send it to us first."
        intro="We flag auto-renewals, price increases and lock-ins — before you commit. Get a practical, one-page commercial review of the terms that matter."
      />
      <section aria-label="What we review">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-20 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">Your one-page decision brief</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy md:text-3xl">Know what you are agreeing to — before you sign.</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {checks.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-light">
                    <item.icon className="h-5 w-5 text-accent-dark" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-2xl border border-accent-dark/25 bg-mist/50 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">One contract</p>
            <p className="mt-3 text-5xl font-bold tracking-tight text-navy">$49</p>
            <p className="mt-1 text-sm text-slate-500">One-time fee · per contract</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {["One-page commercial review", "Key terms and dates with source references", "Supplier questions and suggested changes", "Ready-to-send email draft"].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />{item}
                </li>
              ))}
            </ul>
            <Link href="/request-audit?service=before-you-sign" className={cn(buttonVariants({ size: "lg" }), "mt-8 w-full")}>
              Request a pre-signing review <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-3 text-center text-xs text-slate-500">No payment or document upload is required to send your request.</p>
          </aside>
        </div>
      </section>
      <section className="bg-mist/40">
        <div className="mx-auto max-w-4xl px-4 py-14 md:py-18 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <FileSearch className="mx-auto h-8 w-8 text-accent-dark" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold text-navy">A clear commercial review — not a legal opinion.</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Before You Sign focuses on commercial terms, costs, obligations and deadlines. It is not legal advice and does not replace a lawyer. If a clause is legally complex, unclear, or involves a significant financial commitment, have a qualified lawyer review it before signing.</p>
          </div>
          <div className="mt-8 rounded-xl border border-mist bg-white p-5">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />We identify what the document says and what deserves attention. You and your legal adviser make the final decision.</p>
          </div>
        </div>
      </section>
      <section>
        <div className="mx-auto max-w-4xl px-4 py-14 text-center md:py-18 lg:px-8">
          <h2 className="text-2xl font-bold text-navy">Already signed? We can still help.</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">Use Renewal Audit to organize existing contracts, renewal dates and notice deadlines. For ongoing oversight, ask about Renewal Watch.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/pricing" className={buttonVariants({ variant: "outline" })}>Explore Renewal Audit pricing</Link>
            <Link href="/request-audit" className={buttonVariants()}>Request an audit <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
