import Link from "next/link";
import { ArrowRight, Download, FileSpreadsheet } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FreeChecklistPreview() {
  return (
    <section aria-labelledby="free-checklist-heading" className="bg-mist/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between md:py-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">Free resource</p>
          <h2 id="free-checklist-heading" className="mt-3 text-2xl font-bold tracking-tight text-navy md:text-3xl">A simple checklist to stay ahead of contract renewals.</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">Track renewal dates, cancellation notice deadlines, supplier price changes and the person responsible — with a free spreadsheet template. No signup required.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/free-renewal-checklist" className={cn(buttonVariants(), "gap-2")}>Get the free checklist <ArrowRight className="h-4 w-4" /></Link>
          <a href="/free-renewal-checklist.csv" download className={cn(buttonVariants({ variant: "outline" }), "gap-2")}><Download className="h-4 w-4" /> CSV</a>
        </div>
      </div>
    </section>
  );
}
