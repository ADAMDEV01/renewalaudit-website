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
    "Request a contract or subscription review. Tell us about your business in one short form; no documents or payment are needed to submit. Receive a fixed quotation by email.",
  alternates: { canonical: "/request-audit" },
};

function FormSkeleton() {
  return (
    <div
      className="animate-pulse rounded-xl border border-mist bg-white p-6 md:p-8"
      aria-hidden="true"
    >
      <div className="mx-auto h-2 w-2/3 rounded-full bg-mist" />
      <div className="mt-8 h-6 w-40 rounded bg-mist" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="h-11 rounded-lg bg-mist" />
        <div className="h-11 rounded-lg bg-mist" />
      </div>
      <div className="mt-5 h-11 rounded-lg bg-mist" />
      <div className="mt-10 flex justify-end">
        <div className="h-12 w-36 rounded-lg bg-mist" />
      </div>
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
  const serviceParam = params.service;
  const service =
    (Array.isArray(serviceParam) ? serviceParam[0] : serviceParam) ===
    "before-you-sign"
      ? "before-you-sign"
      : undefined;

  return <AuditRequestForm defaultPackage={defaultPackage} service={service} />;
}

const sideIcons = [FileCheck, ShieldCheck, Timer];

export default function RequestAuditPage({
  searchParams,
}: PageProps<"/request-audit">) {
  return (
    <>
      <PageHero title={requestAudit.title} intro={requestAudit.intro} />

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
