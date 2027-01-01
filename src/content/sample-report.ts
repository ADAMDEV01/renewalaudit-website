/**
 * Sample Report page content — a guided product tour.
 * IMPORTANT: every name, figure, and date here is illustrative demo data.
 * Never use real client documents on this page.
 * Keep this data in sync with scripts/generate-samples.mjs (the downloads).
 */

export type RenewalStatus = "Tracked" | "Review" | "Verify" | "Confirmed";

export const sampleReport = {
  badge: "Demo Data",
  badgeNote: "Demo Data — illustrative, not real client results.",
  eyebrow: "Sample Report",
  title: "Take the Tour of Your Results",
  intro:
    "Walk through an illustrative audit end-to-end: the overview, the report, the register, the calendar — then download the demo files and see the exact formats you'll receive.",
  tourNav: [
    { label: "Overview", href: "#overview" },
    { label: "The Report", href: "#report" },
    { label: "The Register", href: "#register" },
    { label: "The Calendar", href: "#calendar" },
    { label: "Risk Types", href: "#risks" },
    { label: "Downloads", href: "#downloads" },
  ],
  stats: [
    { label: "Records reviewed", value: "18" },
    { label: "Upcoming renewals", value: "4" },
    { label: "Terms requiring review", value: "2" },
    { label: "Potential overlaps", value: "3" },
  ],
  needsAttention: {
    title: "Needs Attention",
    intro: "The items that need a decision or verification first — always at the top of your results.",
    items: [
      {
        action: "Design Tool renews Feb 14 — decide before the Jan 30 notice deadline.",
        tag: "Decision",
      },
      {
        action: "Cloud Service tier appears larger than usage — verify before Mar 03.",
        tag: "Verify",
      },
      {
        action: "Two design tools may overlap (Design Tool + secondary plan) — confirm usage.",
        tag: "Overlap",
      },
    ],
  },
  renewalTable: {
    title: "Upcoming Renewal Deadlines",
    caption:
      "Each renewal comes with its notice deadline — the date you must act by to avoid an automatic renewal.",
    columns: ["Service", "Renewal Date", "Notice By", "Status"],
    rows: [
      { service: "Design Tool", renewalDate: "Feb 14", noticeBy: "Jan 30", status: "Review" },
      { service: "CRM Platform", renewalDate: "Mar 02", noticeBy: "Jan 31", status: "Tracked" },
      { service: "Cloud Service", renewalDate: "Mar 18", noticeBy: "Mar 03", status: "Verify" },
      { service: "Team Messaging App", renewalDate: "Mar 27", noticeBy: "Mar 12", status: "Tracked" },
    ] as { service: string; renewalDate: string; noticeBy: string; status: RenewalStatus }[],
  },
  registerPreview: {
    title: "Contract Register (Excerpt)",
    caption: "Showing 6 of 18 records — the full register covers every document.",
    columns: ["ID", "Service", "Term", "Cost", "Renews", "Notice By", "Status", "Source"],
    rows: [
      { id: "R-01", service: "Design Tool", term: "Team plan — 12 seats", cost: "$1,680/yr", renews: "Feb 14", noticeBy: "Jan 30", status: "Review", source: "Contract, p. 4" },
      { id: "R-02", service: "CRM Platform", term: "Growth plan — 10 seats", cost: "$2,400/yr", renews: "Mar 02", noticeBy: "Jan 31", status: "Tracked", source: "Order form §3" },
      { id: "R-03", service: "Cloud Service", term: "Storage & compute", cost: "$3,600/yr", renews: "Mar 18", noticeBy: "Mar 03", status: "Verify", source: "Invoice #1182" },
      { id: "R-04", service: "Team Messaging App", term: "Business plan", cost: "$1,200/yr", renews: "Mar 27", noticeBy: "Mar 12", status: "Tracked", source: "Contract, p. 2" },
      { id: "R-05", service: "E-signature Tool", term: "Standard plan", cost: "$660/yr", renews: "May 09", noticeBy: "Apr 24", status: "Confirmed", source: "Contract, p. 3" },
      { id: "R-06", service: "Analytics Tool", term: "Pro plan", cost: "$1,080/yr", renews: "Jun 15", noticeBy: "May 31", status: "Tracked", source: "Order form §1" },
    ],
  },
  reportPreview: {
    title: "Audit Report (Excerpt)",
    findings: [
      {
        heading: "Decision needed — Design Tool",
        text: "Auto-renews on Feb 14 unless cancelled 15 days ahead. Cancellation notice due by Jan 30. Decide whether to keep or cancel.",
        source: "Contract, p. 4",
        flag: "high",
      },
      {
        heading: "Verify usage — Cloud Service",
        text: "Current usage appears lower than the contracted tier. Verify actual usage before the Mar 03 notice deadline to avoid overpaying for another year.",
        source: "Invoice #1182",
        flag: "high",
      },
      {
        heading: "Notice window — CRM Platform",
        text: "Cancellation notice must be sent 30 days before the Mar 02 renewal. Review seat count vs. active users before Feb 02.",
        source: "Order form §3",
        flag: "medium",
      },
    ],
    priceIncreaseExample: {
      heading: "Price increase detected — CRM Platform",
      text: "The previous invoice shows $2,400/year. The renewal quote lists $2,760/year — an increase of $360 (15%). Confirm whether the new rate is contractually permitted before renewal.",
      source: "Previous invoice #1041 + renewal quote — illustrative demo",
      emailSubject: "Request to review the proposed renewal price",
      emailBody: "Hello,\\n\\nWe are reviewing the upcoming renewal and noticed the annual price has increased from $2,400 to $2,760. Before confirming renewal, could you share the basis for this 15% increase and whether you can maintain the previous rate or offer a more suitable tier?\\n\\nThank you.",
    },
    clauseExample: {
      eyebrow: "How a clause becomes an action",
      clauseLabel: "The contract clause (demo clause)",
      clause:
        "\u201C…renews automatically for successive twelve (12) month periods unless either party provides written notice at least fifteen (15) days prior to the end of the then-current term.\u201D",
      clauseSource: "Contract, p. 4 — illustrative demo clause",
      actionLabel: "Your recommended action",
      action:
        "Send a renewal or cancellation decision by Jan 30 — 15 days before the Feb 14 renewal. Marked High priority: missing this date commits you to another full year.",
      actionMeta: "Priority: High · Source: Contract, p. 4",
    },
  },
  riskTypes: {
    title: "The Risk Types We Look For",
    intro:
      "Every contract is checked against the same patterns — the ones that quietly cost money:",
    items: [
      {
        title: "Auto-renewal without a real exit",
        description:
          "Terms that renew automatically with no or a very short notice window — the renewal happens unless you actively stop it.",
      },
      {
        title: "Notice windows tighter than expected",
        description:
          "Cancellation rights that expire weeks before the renewal date itself, so acting on the renewal date is already too late.",
      },
      {
        title: "Price changes at renewal",
        description:
          "Clauses that allow a price increase in the next term — worth knowing before, not after, it takes effect.",
      },
      {
        title: "Overlapping services",
        description:
          "Two or more tools covering the same job, or licenses sized for a team that has since changed.",
      },
    ],
  },
  actionList: {
    title: "Prioritized Action List (Example)",
    caption: "Sorted by urgency — what to do first, and by when.",
    items: [
      { priority: "High", action: "Decide on the Design Tool renewal — cancellation notice is due by Jan 30.", due: "By Jan 30" },
      { priority: "High", action: "Verify Cloud Service usage and tier before the notice deadline.", due: "By Mar 03" },
      { priority: "Medium", action: "Check CRM Platform seat count against active users.", due: "Before Feb 02" },
      { priority: "Medium", action: "Confirm the Team Messaging App plan size against current headcount.", due: "Before Mar 12" },
      { priority: "Low", action: "Review the E-signature Tool plan at renewal — usage appears stable.", due: "By May 09" },
    ],
  },
  downloads: {
    title: "Download the Demo Files",
    caption:
      "The same illustrative data as downloadable files — exactly the formats you receive (deliverables vary by package).",
    files: [
      {
        name: "Demo contract register",
        format: "XLSX",
        href: "/sample/demo-contract-register.xlsx",
        description: "18 illustrative records with costs, dates, and sources.",
        why: "Your working file — filter by status, sort by notice date, and update it as you act.",
      },
      {
        name: "Demo audit report",
        format: "PDF",
        href: "/sample/demo-audit-report.pdf",
        description: "A short report with findings and prioritized actions.",
        why: "Shareable with partners or management — the findings and next steps in one document.",
      },
      {
        name: "Demo renewal calendar",
        format: "ICS",
        href: "/sample/demo-renewals.ics",
        description: "Four illustrative renewals to import into your calendar.",
        why: "Import once — renewal and notice dates appear where you already plan your week.",
      },
    ],
  },
  disclaimer:
    "All names, figures, and dates above are illustrative. This page never uses real client documents.",
  cta: {
    text: "Want this for your business?",
    buttonLabel: "Request an Audit",
    href: "/request-audit",
  },
} as const;
