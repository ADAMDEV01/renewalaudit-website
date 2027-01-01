import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Download, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Free Contract Renewal Checklist",
  description:
    "Download a practical free checklist to track contract owners, renewal dates, cancellation notice deadlines, price changes and supplier commitments.",
  alternates: { canonical: "/free-renewal-checklist" },
};

const groups = [
  {
    title: "Identify every commitment",
    items: [
      "List each supplier, product and contract or order form.",
      "Record the contracting legal entity and internal business owner.",
      "Capture the contract start date, minimum term and current end date.",
      "Record the current recurring price, billing frequency, currency and taxes.",
      "List committed seats, usage minimums, add-ons and renewal quantities.",
    ],
  },
  {
    title: "Find the dates that matter",
    items: [
      "Confirm whether the agreement renews automatically.",
      "Record the renewal date and the exact cancellation or non-renewal notice period.",
      "Calculate the last date notice can be received, allowing for time zone and delivery rules.",
      "Record the required notice method, recipient and address from the contract.",
      "Set an internal decision date before the contractual notice deadline.",
    ],
  },
  {
    title: "Check price and exit exposure",
    items: [
      "Compare the latest invoice with the next renewal quote.",
      "Check indexation, uplift caps, unilateral price-change rights and advance notice.",
      "Record early termination fees, minimum spend and remaining commitment.",
      "Check seat reductions, auto-added users, overage rates and unused capacity.",
      "Flag missing schedules, order forms, amendments or referenced online terms.",
    ],
  },
  {
    title: "Assign action and evidence",
    items: [
      "Assign one named owner for each renewal.",
      "Set a decision date and a reminder before the notice deadline.",
      "Save the source document and the clause or page supporting each key date.",
      "Record the next action: keep, cancel, reduce, renegotiate or verify.",
      "Mark uncertain dates and terms as unconfirmed until checked against the supplier.",
    ],
  },
];

export default function FreeRenewalChecklistPage() {
  return (
    <>
      <PageHero
        eyebrow="Free resource"
        title="Never let a renewal deadline surprise you."
        intro="Use this practical checklist to build a clear view of your contracts, subscription costs and cancellation notice dates. Download the spreadsheet or work through the list below."
      />
      <section>
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: CalendarCheck, title: "Renewal date ≠ notice date", text: "Track the earlier date when you must act, not just when the contract renews." },
              { icon: FileSpreadsheet, title: "One working register", text: "Keep owners, costs, evidence and next actions together in a simple spreadsheet." },
              { icon: ShieldCheck, title: "Verify against the source", text: "Record the clause or page and mark unclear information as unconfirmed." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-mist bg-white p-5">
                <item.icon className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                <h2 className="mt-3 font-semibold text-navy">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-accent-dark/25 bg-accent-light/20 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-navy">Download the free renewal register checklist</h2>
              <p className="mt-1 text-sm text-slate-600">A simple CSV you can open in Excel, Google Sheets or Numbers. No email gate.</p>
            </div>
            <a href="/free-renewal-checklist.csv" download className={cn(buttonVariants({ size: "lg" }), "shrink-0")}>
              <Download className="h-4 w-4" aria-hidden="true" /> Download CSV
            </a>
          </div>
          <div className="mt-10 space-y-8">
            {groups.map((group, index) => (
              <section key={group.title} className="rounded-xl border border-mist bg-white p-6">
                <p className="font-mono text-xs font-semibold text-accent-dark">SECTION {String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-xl font-semibold text-navy">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                      <span className="mt-1 h-4 w-4 shrink-0 rounded border border-slate-300" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="mt-10 rounded-xl bg-navy p-7 text-white">
            <h2 className="text-2xl font-semibold">Want us to review the documents for you?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">RenewalAudit turns contracts, invoices and subscription terms into a source-referenced register, deadline calendar and prioritized action list. Start with a free review of up to two documents.</p>
            <Link href="/request-audit" className={cn(buttonVariants({ size: "lg" }), "mt-5")}>Request a free review <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
