import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "SaaS Contract Review for Businesses",
  description: "Review SaaS subscription terms, auto-renewals, cancellation notice periods, price increases, seat commitments and renewal costs before they catch your business out.",
  alternates: { canonical: "/saas-contract-review" },
};

const checks = [
  ["Auto-renewal and notice periods", "Identify the renewal trigger, required notice window, notice recipient and the last date to act."],
  ["Price increases and billing changes", "Compare invoices and renewal quotes, and locate contractual uplift rights, caps and notice requirements."],
  ["Seats, usage and minimum commitments", "Record committed seats, minimum spend, overages, add-ons and unused capacity where the documents show them."],
  ["Source-linked actions", "Receive a practical register and prioritized actions, with important dates and findings tied back to the source documents."],
];

export default function SaasContractReviewPage() {
  return (
    <>
      <PageHero eyebrow="SaaS contract review" title="Know what your software contracts commit you to." intro="A practical review of SaaS subscription agreements, order forms and invoices — focused on renewal deadlines, price changes, seats and commercial commitments." />
      <section className="mx-auto max-w-5xl px-4 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {checks.map(([title, body]) => (
            <div key={title} className="rounded-xl border border-mist bg-white p-6">
              <CheckCircle2 className="h-5 w-5 text-accent-dark" aria-hidden="true" />
              <h2 className="mt-3 font-semibold text-navy">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-xl bg-mist/50 p-7">
          <h2 className="text-2xl font-semibold text-navy">A clear deliverable, not another dashboard.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">Depending on the agreed scope, you receive a contract register, renewal and cancellation report, calendar file and action list. We reference key findings to the documents supplied and mark uncertain information rather than guessing.</p>
          <p className="mt-3 text-sm text-slate-600">We provide commercial document organization and review, not legal advice or supplier representation. You decide what to keep, cancel or negotiate.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/pricing" className={buttonVariants({ variant: "outline" })}>View pricing</Link>
            <Link href="/request-audit" className={buttonVariants()}>Request a review <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
