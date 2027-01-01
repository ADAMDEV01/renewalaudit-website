import Link from "next/link";
import { ArrowRight, CalendarClock, Check, TrendingUp, LockKeyhole, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const outcomes = [
  { icon: CalendarClock, text: "Auto-renewal and cancellation notice deadlines" },
  { icon: TrendingUp, text: "Price increase rights and conditions" },
  { icon: LockKeyhole, text: "Minimum term, seats and total commitment" },
  { icon: Mail, text: "Supplier questions and a ready-to-send email" },
];

export function BeforeYouSignPreview() {
  return (
    <section aria-labelledby="before-you-sign-heading" className="border-y border-mist bg-mist/35">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1fr_auto] md:py-20 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">Before you commit</p>
          <h2 id="before-you-sign-heading" className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy md:text-4xl">About to sign or renew? Send it to us first.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">Before You Sign turns a new contract or renewal offer into a one-page commercial decision brief — so you can raise the right questions before you are locked in.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {outcomes.map(({ icon: Icon, text }) => <li key={text} className="flex items-start gap-2 text-sm text-slate-700"><Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />{text}</li>)}
          </ul>
          <p className="mt-7 text-xs text-slate-500">Commercial review only — not legal advice. Ask a qualified lawyer about complex legal clauses or significant commitments.</p>
        </div>
        <div className="rounded-2xl border border-accent-dark/25 bg-white p-7 text-center shadow-sm md:min-w-64">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">Per contract</p>
          <p className="mt-2 text-5xl font-bold text-navy">$49</p>
          <p className="mt-1 text-sm text-slate-500">One-time · no subscription</p>
          <Link href="/before-you-sign" className={cn(buttonVariants(), "mt-6 w-full")}>See how it works <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/request-audit?service=before-you-sign" className="mt-4 inline-flex text-sm font-medium text-accent-dark hover:underline">Request a review</Link>
        </div>
      </div>
    </section>
  );
}
