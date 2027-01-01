import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Thank You",
  description: "We received your audit request and will reply by email.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

/** Reads ?ref= — the request's reference number. */
async function ReferenceBanner({
  searchParams,
  emailUnavailable,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  emailUnavailable: boolean;
}) {
  const params = await searchParams;
  const requested = params.ref;
  const reference = Array.isArray(requested) ? requested[0] : requested;

  return (
    <div className="mt-10 rounded-xl border border-accent-dark/30 bg-accent-light/60 p-6 text-left">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Your reference number
      </p>
      <p className="mt-1.5 font-mono text-2xl font-bold tracking-wider text-accent-dark">
        {reference ?? "—"}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Keep this number — it is how we track your request.
        {emailUnavailable
          ? " Email confirmation is temporarily unavailable, but your request has been saved successfully. Contact us directly if you need to follow up."
          : " A confirmation email with the same reference is on its way to your inbox."}
      </p>
    </div>
  );
}

function ReferenceSkeleton() {
  return (
    <div
      className="mt-10 h-28 animate-pulse rounded-xl border border-mist bg-mist/40"
      aria-hidden="true"
    />
  );
}

export default async function ThankYouPage({
  searchParams,
}: PageProps<"/thank-you">) {
  const params = await searchParams;
  const emailUnavailable = params.email === "unavailable";

  return (
    <section aria-labelledby="thank-you-heading" className="bg-mist/40">
      <div className="mx-auto max-w-2xl px-4 py-20 text-center md:py-28 lg:px-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-light">
          <CircleCheck className="h-8 w-8 text-accent-dark" aria-hidden="true" />
        </span>
        <h1
          id="thank-you-heading"
          className="mt-7 text-3xl font-bold tracking-tight text-navy md:text-4xl"
        >
          Thank you — your request is in.
        </h1>
        <p className="mt-5 leading-relaxed">
          {emailUnavailable
            ? "We received and saved your request. Email notifications are not available yet, so please use the contact email below for follow-up."
            : "We received your request and will review the scope. Expect an email with your quotation — usually within 1 business day."}
        </p>

        <Suspense fallback={<ReferenceSkeleton />}>
          <ReferenceBanner searchParams={searchParams} emailUnavailable={emailUnavailable} />
        </Suspense>

        <div className="mt-10 rounded-xl border border-mist bg-white p-6 text-left shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            What happens next
          </h2>
          <ol className="mt-4 space-y-3">
            {[
              "We review your scope and send a clear quotation by email.",
              "You approve the quotation and pay a 50% deposit to start.",
              "We send secure upload instructions — and the audit begins.",
            ].map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="mt-0.5 font-mono text-xs font-semibold text-accent-dark">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Questions in the meantime? Email{" "}
          <a
            href={`mailto:${site.contactEmail}`}
            className="font-medium text-accent-dark hover:underline"
          >
            {site.contactEmail}
          </a>
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            Back to home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/pricing"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            View pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
