import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Vendor Contract Renewal Review",
  description: "Review vendor agreements before renewal. Check notice deadlines, automatic renewals, price uplifts, minimum terms and total supplier commitments.",
  alternates: { canonical: "/vendor-contract-renewal-review" },
};

const checks = [
  ["Renewal and cancellation mechanics", "Find the renewal date, notice period, required delivery method and the contractual notice deadline."],
  ["Supplier price changes", "Compare the previous invoice with the renewal quote and identify contractual rights to increase prices."],
  ["Lock-ins and exit exposure", "Review minimum terms, committed quantities, early termination charges and other obligations visible in the documents."],
  ["Questions to send the supplier", "Turn unclear terms and commercial changes into a prioritized list of questions and suggested next steps."],
];

export default function VendorContractRenewalReviewPage() {
  return (
    <>
      <PageHero eyebrow="Vendor renewal review" title="Review the supplier terms before the next renewal." intro="Make supplier renewals easier to manage. We organize the dates, price changes, minimum commitments and questions that deserve attention before you approve another term." />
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
          <h2 className="text-2xl font-semibold text-navy">Choose the right review for the stage you are at.</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">If you have an existing portfolio of supplier contracts, use Renewal Audit to organize multiple documents and upcoming obligations. If you are reviewing one new agreement or renewal offer before signing, Before You Sign provides a focused one-contract commercial brief for $49, subject to scope confirmation.</p>
          <p className="mt-3 text-sm text-slate-600">This is a commercial review, not legal advice. Ask a qualified lawyer to review legally complex terms or material commitments.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/pricing" className={buttonVariants({ variant: "outline" })}>Compare services</Link>
            <Link href="/request-audit" className={buttonVariants()}>Request a review <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
