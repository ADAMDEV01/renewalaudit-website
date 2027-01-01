/**
 * Sample Report page content.
 * IMPORTANT: every name, figure, and date here is illustrative demo data.
 * Never use real client documents on this page.
 */

export type RenewalStatus = "Tracked" | "Review" | "Verify" | "Confirmed";

export const sampleReport = {
  badge: "Demo Data",
  eyebrow: "Sample Report",
  title: "What Your Audit Results Look Like",
  intro:
    "A walk-through of an illustrative audit: an organized register, tracked deadlines, flagged risks, and a prioritized action list. All names, figures, and dates are illustrative.",
  stats: [
    { label: "Records reviewed", value: "18" },
    { label: "Upcoming renewals", value: "4" },
    { label: "Terms requiring review", value: "2" },
    { label: "Potential overlaps", value: "3" },
  ],
  renewalTable: {
    title: "Upcoming Renewal Deadlines",
    caption:
      "Each renewal comes with its notice deadline — the date you must act by to avoid an automatic renewal.",
    columns: ["Service", "Renewal Date", "Status"],
    rows: [
      { service: "Design Tool", renewalDate: "Feb 14", status: "Review" },
      { service: "CRM Platform", renewalDate: "Mar 02", status: "Tracked" },
      { service: "Cloud Service", renewalDate: "Mar 18", status: "Verify" },
      {
        service: "Team Messaging App",
        renewalDate: "Mar 27",
        status: "Tracked",
      },
    ] as { service: string; renewalDate: string; status: RenewalStatus }[],
  },
  registerPreview: {
    title: "Contract Register (Excerpt)",
    caption: "Showing 6 of 18 records — the full register covers every document.",
    columns: ["ID", "Service", "Term", "Cost", "Renews", "Notice By", "Status", "Source"],
    rows: [
      {
        id: "R-01",
        service: "Design Tool",
        term: "Team plan — 12 seats",
        cost: "$1,680/yr",
        renews: "Feb 14",
        noticeBy: "Jan 30",
        status: "Review",
        source: "Contract, p. 4",
      },
      {
        id: "R-02",
        service: "CRM Platform",
        term: "Growth plan — 10 seats",
        cost: "$2,400/yr",
        renews: "Mar 02",
        noticeBy: "Feb 02",
        status: "Tracked",
        source: "Order form §3",
      },
      {
        id: "R-03",
        service: "Cloud Service",
        term: "Storage & compute",
        cost: "$3,600/yr",
        renews: "Mar 18",
        noticeBy: "Mar 03",
        status: "Verify",
        source: "Invoice #1182",
      },
      {
        id: "R-04",
        service: "Team Messaging App",
        term: "Business plan",
        cost: "$1,200/yr",
        renews: "Mar 27",
        noticeBy: "Mar 12",
        status: "Tracked",
        source: "Contract, p. 2",
      },
      {
        id: "R-05",
        service: "E-signature Tool",
        term: "Standard plan",
        cost: "$660/yr",
        renews: "May 09",
        noticeBy: "Apr 24",
        status: "Confirmed",
        source: "Contract, p. 3",
      },
      {
        id: "R-06",
        service: "Analytics Tool",
        term: "Pro plan",
        cost: "$1,080/yr",
        renews: "Jun 15",
        noticeBy: "May 31",
        status: "Tracked",
        source: "Order form §1",
      },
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
  },
  actionList: {
    title: "Prioritized Action List (Example)",
    caption: "Sorted by urgency — what to do first, and by when.",
    items: [
      {
        priority: "High",
        action:
          "Decide on the Design Tool renewal — cancellation notice is due by Jan 30.",
        due: "By Jan 30",
      },
      {
        priority: "High",
        action:
          "Verify Cloud Service usage and tier before the notice deadline.",
        due: "By Mar 03",
      },
      {
        priority: "Medium",
        action:
          "Check CRM Platform seat count against active users.",
        due: "Before Feb 02",
      },
      {
        priority: "Medium",
        action:
          "Confirm the Team Messaging App plan size against current headcount.",
        due: "Before Mar 12",
      },
      {
        priority: "Low",
        action:
          "Review the E-signature Tool plan at renewal — usage appears stable.",
        due: "By May 09",
      },
    ],
  },
  downloads: {
    title: "Download the Demo Files",
    caption:
      "The same illustrative data as downloadable files, so you can see the real deliverable formats.",
    files: [
      {
        name: "Demo contract register",
        format: "XLSX",
        href: "/sample/demo-contract-register.xlsx",
        description: "18 illustrative records with costs, dates, and sources.",
      },
      {
        name: "Demo audit report",
        format: "PDF",
        href: "/sample/demo-audit-report.pdf",
        description: "A short report with findings and prioritized actions.",
      },
      {
        name: "Demo renewal calendar",
        format: "ICS",
        href: "/sample/demo-renewals.ics",
        description: "Four illustrative renewals to import into your calendar.",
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
