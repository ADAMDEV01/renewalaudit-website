import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarPlus,
  Download,
  FileSpreadsheet,
  FileText,
  Info,
  Quote,
  TriangleAlert,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SpreadsheetMock } from "@/components/mockups/spreadsheet-mock";
import { CalendarMock } from "@/components/mockups/calendar-mock";
import { ReportMock } from "@/components/mockups/report-mock";
import { StatusChip } from "@/components/mockups/status-chip";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { sampleReport } from "@/content/sample-report";

export const metadata: Metadata = {
  title: "Sample Report",
  description:
    "Take the tour: a realistic contract register, renewal report, risk findings, and downloadable demo files — exactly the formats an audit delivers. All data is illustrative.",
  alternates: { canonical: "/sample-report" },
};

/** CTA shown after each tour stop. */
function TourCta({ label = "Request an Audit" }: { label?: string }) {
  return (
    <Link
      href={sampleReport.cta.href}
      className={buttonVariants({ size: "lg" })}
    >
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export default function SampleReportPage() {
  const clause = sampleReport.reportPreview.clauseExample;

  return (
    <>
      <PageHero
        badge={<Badge variant="amber">{sampleReport.badgeNote}</Badge>}
        eyebrow={sampleReport.eyebrow}
        title={sampleReport.title}
        intro={sampleReport.intro}
      />

      {/* Tour navigation */}
      <nav
        aria-label="Sample report tour"
        className="sticky top-16 z-30 border-b border-mist bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80"
      >
        <div className="mx-auto max-w-6xl overflow-x-auto px-4 lg:px-8">
          <ul className="flex min-w-max items-center gap-1 py-2.5">
            {sampleReport.tourNav.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-mist hover:text-navy"
                >
                  <span className="font-mono text-xs text-accent-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── Stop 1: Overview ─────────────────────────────── */}
      <section id="overview" aria-labelledby="overview-heading" className="scroll-mt-32">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="overview-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            The Overview
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            Your results start with the headline numbers — then everything
            below can be traced to a source document.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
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

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Needs attention */}
            <div className="min-w-0 rounded-xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="flex items-center gap-2.5 text-lg font-semibold text-navy">
                <BellRing
                  className="h-5 w-5 text-amber-600"
                  aria-hidden="true"
                />
                {sampleReport.needsAttention.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {sampleReport.needsAttention.intro}
              </p>
              <ul className="mt-5 space-y-3">
                {sampleReport.needsAttention.items.map((item) => (
                  <li
                    key={item.action}
                    className="flex items-start gap-3 rounded-lg border border-amber-200/70 bg-white p-4"
                  >
                    <span className="mt-0.5 w-fit shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                      {item.tag}
                    </span>
                    <span className="text-sm leading-relaxed text-navy">
                      {item.action}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Renewal deadlines */}
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-navy">
                {sampleReport.renewalTable.title}
              </h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-slate-500">
                {sampleReport.renewalTable.caption}
              </p>
              <div className="overflow-x-auto rounded-xl border border-mist bg-white shadow-sm">
                <table className="w-full min-w-[480px] text-left text-sm">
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
                        <td className="px-5 py-3.5 font-medium text-navy">
                          {row.noticeBy}
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusChip status={row.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stop 2: The Report ────────────────────────────── */}
      <section
        id="report"
        aria-labelledby="report-heading"
        className="scroll-mt-32 bg-mist/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="report-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            The Report — What Needs Attention, and Why
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            Findings are written for decisions: what was found, what it means,
            and what to do — every one with its source.
          </p>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-navy">
                {sampleReport.reportPreview.title}
              </h3>
              <div className="mt-5">
                <ReportMock />
              </div>
            </div>

            {/* Clause → action example */}
            <div>
              <h3 className="text-lg font-semibold text-navy">
                <Quote className="mr-2 inline h-5 w-5 text-slate-400" aria-hidden="true" />
                {clause.eyebrow}
              </h3>
              <div className="mt-5 grid gap-4">
                <figure className="rounded-xl border border-mist bg-white p-5 shadow-sm">
                  <figcaption className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {clause.clauseLabel}
                  </figcaption>
                  <blockquote className="mt-3 border-l-4 border-mist pl-4 text-sm italic leading-relaxed text-slate-600">
                    {clause.clause}
                  </blockquote>
                  <figcaption className="mt-3 font-mono text-[11px] text-slate-400">
                    {clause.clauseSource}
                  </figcaption>
                </figure>

                <div className="relative rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                  <span
                    className="absolute -top-5 left-1/2 -translate-x-1/2"
                    aria-hidden="true"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-200 bg-white shadow-sm">
                      <ArrowRight className="h-4 w-4 text-accent-dark" />
                    </span>
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                    {clause.actionLabel}
                  </p>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-navy">
                    {clause.action}
                  </p>
                  <p className="mt-3 flex items-center gap-2 font-mono text-[11px] text-slate-400">
                    <TriangleAlert
                      className="h-3.5 w-3.5 text-amber-600"
                      aria-hidden="true"
                    />
                    {clause.actionMeta}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-accent-dark/25 bg-accent-light/20 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">Price increase check — illustrative example</p>
            <h3 className="mt-2 text-lg font-semibold text-navy">{sampleReport.reportPreview.priceIncreaseExample.heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{sampleReport.reportPreview.priceIncreaseExample.text}</p>
            <p className="mt-3 font-mono text-[11px] text-slate-400">{sampleReport.reportPreview.priceIncreaseExample.source}</p>
            <div className="mt-5 rounded-lg border border-mist bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Ready-to-send negotiation email — example</p>
              <p className="mt-3 text-sm font-semibold text-navy">Subject: {sampleReport.reportPreview.priceIncreaseExample.emailSubject}</p>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{sampleReport.reportPreview.priceIncreaseExample.emailBody}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start gap-3 rounded-xl border border-mist bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              The full report also contains the prioritized action list and
              the notes section — see the demo PDF below.
            </p>
            <TourCta />
          </div>
        </div>
      </section>

      {/* ── Stop 3: The Register ────────────────────────────── */}
      <section id="register" aria-labelledby="register-heading" className="scroll-mt-32">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="register-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            The Register — Your Working File
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            {sampleReport.registerPreview.caption}
          </p>
          <div className="mt-8">
            <SpreadsheetMock />
          </div>
          <div className="mt-8 flex flex-col items-start gap-3 rounded-xl border border-mist bg-mist/40 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Filter by status, sort by notice date, and mark items as handled
              — it is a normal spreadsheet, because that is what you asked
              for: no logins, no learning curve.
            </p>
            <TourCta />
          </div>
        </div>
      </section>

      {/* ── Stop 4: The Calendar ────────────────────────────── */}
      <section
        id="calendar"
        aria-labelledby="calendar-heading"
        className="scroll-mt-32 bg-mist/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="calendar-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            The Calendar — Notice Dates vs. Renewal Dates
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            Two kinds of dates matter: the renewal date, and the earlier
            notice deadline you must act by. Both are on the calendar — with
            reminders set two weeks ahead.
          </p>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <CalendarMock />
            <ul className="space-y-3">
              {[
                {
                  title: "Notice deadline comes first",
                  text: "By Mar 03 you must decide on the Cloud Service — the renewal itself is Mar 18, but acting then is already too late.",
                },
                {
                  title: "Reminders built in",
                  text: "Each entry carries a reminder 14 days before its notice deadline — so “act by” dates reach you before they pass.",
                },
                {
                  title: "One import, everywhere",
                  text: "The .ics file imports into Google Calendar, Outlook, and Apple Calendar — the tools your team already opens daily.",
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-mist bg-white p-5"
                >
                  <h3 className="text-sm font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-col items-start gap-3 rounded-xl border border-mist bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              The calendar file is included in the Business and Complete
              packages.
            </p>
            <TourCta />
          </div>
        </div>
      </section>

      {/* ── Stop 5: Risk types ─────────────────────────────── */}
      <section id="risks" aria-labelledby="risks-heading" className="scroll-mt-32">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="risks-heading"
            className="text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            {sampleReport.riskTypes.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            {sampleReport.riskTypes.intro}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {sampleReport.riskTypes.items.map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-mist bg-white p-6"
              >
                <h3 className="text-base font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Stop 6: Downloads ──────────────────────────────── */}
      <section
        id="downloads"
        aria-labelledby="downloads-heading"
        className="scroll-mt-32 bg-mist/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:px-8">
          <h2
            id="downloads-heading"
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
                    <span className="mt-1 text-sm leading-relaxed text-slate-500">
                      {file.description}
                    </span>
                    <span className="mt-3 rounded-lg bg-mist/60 p-2.5 text-xs leading-relaxed text-navy">
                      {file.why}
                    </span>
                    <span className="mt-3 font-mono text-xs text-slate-400">
                      {file.format}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="mt-10 flex items-start gap-2.5 rounded-xl border border-mist bg-white p-4 text-sm leading-relaxed text-slate-600">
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
            <div className="mt-6">
              <Link
                href={sampleReport.cta.href}
                className={buttonVariants({ size: "lg" })}
              >
                {sampleReport.cta.buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
