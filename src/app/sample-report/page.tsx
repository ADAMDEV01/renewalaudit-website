import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarPlus,
  Download,
  FileSpreadsheet,
  FileText,
  Info,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SpreadsheetMock } from "@/components/mockups/spreadsheet-mock";
import { CalendarMock } from "@/components/mockups/calendar-mock";
import { ReportMock } from "@/components/mockups/report-mock";
import { StatusChip } from "@/components/mockups/status-chip";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { sampleReport } from "@/content/sample-report";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sample Report",
  description:
    "See what an audit looks like: a contract register, renewal deadlines, flagged risks, a prioritized action list, and downloadable demo files. All data is illustrative.",
  alternates: { canonical: "/sample-report" },
};

const priorityStyles: Record<string, string> = {
  High: "bg-red-50 text-red-700",
  Medium: "bg-amber-100 text-amber-800",
  Low: "bg-navy-50 text-navy-500",
};

export default function SampleReportPage() {
  return (
    <>
      <PageHero
        badge={<Badge variant="amber">{sampleReport.badge}</Badge>}
        eyebrow={sampleReport.eyebrow}
        title={sampleReport.title}
        intro={sampleReport.intro}
      />

      {/* Overview stats */}
      <section aria-label="Audit overview">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {sampleReport.stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-xl border border-mist bg-white p-6 text-center shadow-sm"
              >
                <p className="text-3xl font-bold text-navy md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm text-slate-500">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Upcoming renewal deadlines table */}
      <section
        aria-labelledby="sample-renewals-heading"
        className="bg-mist/40"
      >
        <div className="mx-auto max-w-4xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="sample-renewals-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            {sampleReport.renewalTable.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            {sampleReport.renewalTable.caption}
          </p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-mist bg-white shadow-sm">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-mist bg-mist/50">
                  {sampleReport.renewalTable.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-5 py-3 font-semibold text-navy"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sampleReport.renewalTable.rows.map((row) => (
                  <tr
                    key={row.service}
                    className="border-b border-mist/70 last:border-0"
                  >
                    <td className="px-5 py-3.5 font-medium text-navy">
                      {row.service}
                    </td>
                    <td className="px-5 py-3.5">{row.renewalDate}</td>
                    <td className="px-5 py-3.5">
                      <StatusChip status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Register + report previews */}
      <section aria-labelledby="sample-previews-heading">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2 id="sample-previews-heading" className="sr-only">
            Previews of your deliverables
          </h2>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-navy">
                {sampleReport.registerPreview.title}
              </h3>
              <p className="mb-5 mt-2 text-sm leading-relaxed text-slate-500">
                {sampleReport.registerPreview.caption}
              </p>
              <SpreadsheetMock />
            </div>
            <div className="flex min-w-0 flex-col gap-10">
              <div>
                <h3 className="text-xl font-semibold text-navy">
                  {sampleReport.reportPreview.title}
                </h3>
                <div className="mt-5">
                  <ReportMock />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-navy">
                  Renewal calendar
                </h3>
                <div className="mt-5">
                  <CalendarMock />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action list */}
      <section aria-labelledby="sample-actions-heading" className="bg-mist/40">
        <div className="mx-auto max-w-4xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="sample-actions-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            {sampleReport.actionList.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            {sampleReport.actionList.caption}
          </p>
          <ol className="mt-6 space-y-3">
            {sampleReport.actionList.items.map((item) => (
              <li
                key={item.action}
                className="flex flex-col gap-3 rounded-xl border border-mist bg-white p-5 sm:flex-row sm:items-center"
              >
                <span
                  className={cn(
                    "w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold",
                    priorityStyles[item.priority],
                  )}
                >
                  {item.priority}
                </span>
                <span className="flex-1 text-sm leading-relaxed">
                  {item.action}
                </span>
                <span className="text-xs font-medium text-slate-400 sm:text-sm">
                  {item.due}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Downloads */}
      <section aria-labelledby="sample-downloads-heading">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="sample-downloads-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            {sampleReport.downloads.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            {sampleReport.downloads.caption}
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {sampleReport.downloads.files.map((file) => {
              const Icon =
                file.format === "XLSX"
                  ? FileSpreadsheet
                  : file.format === "PDF"
                    ? FileText
                    : CalendarPlus;
              return (
                <li key={file.href}>
                  <a
                    href={file.href}
                    download
                    className="group flex h-full flex-col rounded-xl border border-mist bg-white p-6 transition-colors hover:border-accent-dark/40 hover:bg-accent-light/20"
                  >
                    <span className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-light">
                        <Icon
                          className="h-5 w-5 text-accent-dark"
                          aria-hidden="true"
                        />
                      </span>
                      <Download
                        className="h-4 w-4 text-slate-400 transition-colors group-hover:text-accent-dark"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-4 text-sm font-semibold text-navy">
                      {file.name}
                    </span>
                    <span className="mt-1 flex-1 text-sm leading-relaxed text-slate-500">
                      {file.description}
                    </span>
                    <span className="mt-3 font-mono text-xs text-slate-400">
                      {file.format}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="mt-10 flex items-start gap-2.5 rounded-xl border border-mist bg-mist/40 p-4 text-sm leading-relaxed text-slate-600">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />
            {sampleReport.disclaimer}
          </p>

          <div className="mt-12 rounded-xl border border-mist bg-white p-8 text-center md:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-navy">
              {sampleReport.cta.text}
            </h2>
            <Link
              href={sampleReport.cta.href}
              className={buttonVariants({ size: "lg" })}
            >
              {sampleReport.cta.buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
