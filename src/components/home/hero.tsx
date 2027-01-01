import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarClock, Check, FileCheck2, LockKeyhole, ScanSearch, ShieldCheck, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/content/home";

const previewRows = [
  { name: "Cloud infrastructure", detail: "Renewal · Mar 18", status: "Review", tone: "amber" },
  { name: "Customer platform", detail: "Notice deadline · Feb 02", status: "Tracked", tone: "green" },
  { name: "Design workspace", detail: "Auto-renewal · Feb 14", status: "Action needed", tone: "rose" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f7fafb]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-[#dcefe9]/70 blur-3xl" />
        <div className="absolute -left-48 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#e7edf5] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(#101c2c 1px,transparent 1px),linear-gradient(90deg,#101c2c 1px,transparent 1px)", backgroundSize: "48px 48px" }} />
      </div>
      <div className="section-shell grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.03fr_.97fr] lg:gap-16 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white/80 px-3.5 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent-dark">{hero.eyebrow}</span>
          </div>
          <h1 className="mt-7 text-[2.7rem] font-semibold leading-[1.08] tracking-[-0.045em] text-navy sm:text-5xl lg:text-[4.15rem]">
            Know what your business is committed to.
            <span className="mt-2 block text-accent-dark">Before it renews.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Contracts and subscriptions hide important dates, notice periods, and recurring costs in the fine print. We bring them into one clear, source-referenced view — with practical next steps.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={hero.primaryCta.href} className={buttonVariants({ size: "lg" })}>
              Request an Audit <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={hero.secondaryCta.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
              Explore a Sample Report <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-accent-dark" /> No account or software</span>
            <span className="inline-flex items-center gap-2"><FileCheck2 className="h-4 w-4 text-accent-dark" /> Source-referenced findings</span>
            <span className="inline-flex items-center gap-2"><CalendarClock className="h-4 w-4 text-accent-dark" /> Clear renewal deadlines</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[590px]">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent/10 via-transparent to-navy/10 blur-xl" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_35px_90px_-42px_rgba(16,28,44,0.42)]">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white"><ScanSearch className="h-4 w-4" /></div>
                <div><p className="text-sm font-semibold text-navy">Commitment overview</p><p className="text-[11px] text-slate-400">Illustrative report preview</p></div>
              </div>
              <span className="rounded-full bg-accent-light px-2.5 py-1 text-[10px] font-bold text-accent-dark">SAMPLE DATA</span>
            </div>
            <div className="grid grid-cols-3 gap-2 border-b border-slate-100 bg-slate-50/80 p-4 sm:gap-3 sm:p-5">
              {[["18","Records reviewed"],["04","Renewals ahead"],["03","Actions to check"]].map(([value,label]) => (
                <div key={label} className="rounded-xl border border-slate-200/70 bg-white p-3 sm:p-4">
                  <p className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">{value}</p><p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
            <div className="p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between"><div><p className="text-sm font-semibold text-navy">Upcoming commitments</p><p className="mt-0.5 text-xs text-slate-400">Example of a prioritized register</p></div><Sparkles className="h-5 w-5 text-accent-dark" /></div>
              <div className="space-y-2">
                {previewRows.map((row) => (
                  <div key={row.name} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-3 sm:px-4">
                    <div className="min-w-0"><p className="truncate text-xs font-semibold text-navy sm:text-sm">{row.name}</p><p className="mt-1 text-[10px] text-slate-500 sm:text-xs">{row.detail}</p></div>
                    <span className={row.tone === "amber" ? "shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-700" : row.tone === "rose" ? "shrink-0 rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-semibold text-rose-700" : "shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700"}>{row.status}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f2f7f5] p-3.5 text-xs leading-5 text-slate-600"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" /> Each key finding is tied to its source document. Unconfirmed details are clearly identified for your review.</div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-3 sm:px-7"><span className="text-[10px] font-medium text-slate-400">A clearer view. Better-informed decisions.</span><span className="inline-flex items-center gap-1 text-[10px] font-semibold text-accent-dark"><Check className="h-3.5 w-3.5" /> Illustrative only</span></div>
          </div>
          <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:block"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">The outcome</p><p className="mt-1 text-sm font-semibold text-navy">Know what needs attention.</p></div>
        </div>
      </div>
    </section>
  );
}
