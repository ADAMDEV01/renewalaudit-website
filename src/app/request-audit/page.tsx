import { Suspense } from "react";
import type { Metadata } from "next";
import { FileCheck, ShieldCheck, Timer } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { AuditRequestForm } from "@/components/forms/audit-request-form";
import { requestAudit } from "@/content/request-audit";
import { site } from "@/content/site";
import { isValidPackage, type PackageOption } from "@/lib/validations";

export const metadata: Metadata = {
  title: "Request an Audit",
  description:
    "Tell us about your business and the documents you want reviewed. We confirm the scope and send you a quotation — no documents needed at this stage.",
  alternates: { canonical: "/request-audit" },
};

function FormSkeleton() {
  return (
    <div
      className="animate-pulse rounded-xl border border-mist bg-white p-6 md:p-8"
      aria-hidden="true"
    >
      <div className="h-6 w-40 rounded bg-mist" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="h-11 rounded-lg bg-mist" />
        <div className="h-11 rounded-lg bg-mist" />
      </div>
      <div className="mt-5 h-11 rounded-lg bg-mist" />
      <div className="mt-8 h-6 w-32 rounded bg-mist" />
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <div className="h-14 rounded-lg bg-mist" />
        <div className="h-14 rounded-lg bg-mist" />
        <div className="h-14 rounded-lg bg-mist" />
      </div>
      <div className="mt-10 h-12 rounded-lg bg-mist" />
    </div>
  );
}

/**
 * Reads ?package= to prefill the form. This component awaits searchParams,
 * so it is wrapped in a Suspense boundary to keep the rest of the page
 * prerenderable (cacheComponents / instant navigations).
 */
async function PrefilledForm({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const requested = params.package;
  const raw = Array.isArray(requested) ? requested[0] : requested;
  const defaultPackage: PackageOption | undefined =
    raw && isValidPackage(raw) ? raw : undefined;

  return <AuditRequestForm defaultPackage={defaultPackage} />;
}

const sideIcons = [FileCheck, ShieldCheck, Timer];

export default function RequestAuditPage({
  searchParams,
}: PageProps<"/request-audit">) {
  return (
    <>
      <PageHero
        title={requestAudit.title}
        intro={requestAudit.intro}
      />

      <section aria-label="Request form">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:py-16 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-mist bg-white p-6 shadow-sm md:p-8">
              <Suspense fallback={<FormSkeleton />}>
                <PrefilledForm searchParams={searchParams} />
              </Suspense>
            </div>
            <p className="mt-4 px-1 text-sm leading-relaxed text-slate-500">
              {requestAudit.noUploadsNote}
            </p>
          </div>

          <aside className="lg:col-span-2">
            <div className="rounded-xl border border-mist bg-mist/40 p-6 md:p-8">
              <h2 className="text-lg font-semibold text-navy">
                {requestAudit.side.heading}
              </h2>
              <ol className="mt-6 space-y-6">
                {requestAudit.side.steps.map((step, index) => {
                  const Icon = sideIcons[index] ?? FileCheck;
                  return (
                    <li key={step.title} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
                        <Icon
                          className="h-5 w-5 text-accent-dark"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-navy">
                          <span className="mr-1.5 font-mono text-xs text-accent-dark">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 rounded-xl border border-mist bg-white p-6">
              <h2 className="text-sm font-semibold text-navy">
                {requestAudit.side.contactAlternative}
              </h2>
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-1 inline-block text-sm font-medium text-accent-dark hover:underline"
              >
                {site.contactEmail}
              </a>
              <p className="mt-4 border-t border-mist pt-4 text-xs leading-relaxed text-slate-500">
                {requestAudit.side.privacyNote}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
