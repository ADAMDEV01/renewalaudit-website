import {
  AlarmClockOff,
  BookMarked,
  CalendarClock,
  CalendarRange,
  ClipboardList,
  Copy,
  FileSearch,
  Files,
  Layers,
  ListChecks,
  ListOrdered,
  Lock,
  RefreshCw,
  SearchCheck,
  ShieldCheck,
  Table,
  TrendingUp,
  UserX,
  type LucideIcon,
} from "lucide-react";

/**
 * Homepage copy. Icons are paired with their copy here so components stay
 * purely presentational.
 */

export const hero = {
  eyebrow: "Contract & Subscription Audit",
  title: "Before you renew: know what to cancel, keep or renegotiate.",
  subtitle:
    "A practical review of your contracts and subscriptions: spot renewal deadlines, price increases, overlapping tools and unused seats — then decide what to cancel, keep or renegotiate.",
  primaryCta: { label: "Request an Audit", href: "/request-audit" },
  secondaryCta: { label: "View Sample Report", href: "/sample-report" },
  trustPoints: [
    "Free 2-document review to get started",
    "Every key finding linked to its source",
    "Clear actions before your next renewal",
  ],
  highlights: [
    {
      icon: FileSearch,
      title: "Contract Review",
      description: "Key terms, costs, and dates extracted and organized.",
    },
    {
      icon: CalendarClock,
      title: "Renewal Tracking",
      description: "Every renewal and notice deadline on one timeline.",
    },
    {
      icon: TrendingUp,
      title: "Cost Visibility",
      description: "See what you pay, to whom, and when it renews.",
    },
  ],
} as const;

export type ProblemCard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const problem = {
  eyebrow: "The Problem",
  title: "Recurring Costs Are Easy to Overlook.",
  subtitle:
    "When subscriptions renew quietly and contracts live in scattered inboxes, avoidable costs build up month after month.",
  cards: [
    {
      icon: AlarmClockOff,
      title: "Missed Cancellation Deadlines",
      description:
        "Notice periods pass without anyone noticing, locking you into another full term.",
    },
    {
      icon: RefreshCw,
      title: "Unexpected Automatic Renewals",
      description:
        "Auto-renew clauses roll contracts forward before you have time to decide.",
    },
    {
      icon: Files,
      title: "Scattered Contract Information",
      description:
        "Terms and dates live across inboxes, drives, and desks with no single view.",
    },
    {
      icon: Layers,
      title: "Overlapping or Unused Subscriptions",
      description:
        "Similar tools and unused seats accumulate quietly as teams change.",
    },
  ] satisfies ProblemCard[],
} as const;

export const risk = {
  eyebrow: "The Cost of Not Knowing",
  title: "What You Risk by Not Reviewing",
  subtitle:
    "None of this shows up as a single large bill — it adds up quietly, one renewal at a time.",
  items: [
    {
      icon: Lock,
      title: "Locked into another term",
      description:
        "A missed notice window commits you to another full period — at the same or a higher price.",
    },
    {
      icon: RefreshCw,
      title: "Renewed on old terms",
      description:
        "Auto-renewals keep the terms you signed years ago, even when your needs have changed.",
    },
    {
      icon: Copy,
      title: "Paying twice for the same job",
      description:
        "Overlapping tools and licenses renew unnoticed because no one compares them side by side.",
    },
    {
      icon: UserX,
      title: "Unused seats renewing anyway",
      description:
        "Teams change, but plans don't — unused seats keep billing until someone notices.",
    },
    {
      icon: AlarmClockOff,
      title: "Decisions made under pressure",
      description:
        "A renewal deadline tomorrow forces rushed choices instead of planned ones.",
    },
    {
      icon: Table,
      title: "No reliable numbers for budgeting",
      description:
        "When recurring costs are scattered, budget planning runs on stale assumptions.",
    },
  ],
} as const;

export const services = {
  eyebrow: "What We Do",
  title: "One Review. A Clearer Picture of Your Business Commitments.",
  subtitle:
    "A focused, one-time audit that turns scattered documents into an organized, actionable overview — this is a service, not software.",
  items: [
    {
      icon: ClipboardList,
      title: "Contract Inventory",
      description:
        "We collect and organize your contracts, subscriptions, costs, and renewal terms into a single, structured register.",
      result:
        "You receive a consolidated register — vendor, service, cost, term, and renewal date for every document.",
    },
    {
      icon: CalendarClock,
      title: "Renewal Risk Review",
      description:
        "We identify upcoming renewal dates and the cancellation notice deadlines that come before them.",
      result:
        "You receive a dated list of renewal and cancellation deadlines — each with its source reference.",
    },
    {
      icon: SearchCheck,
      title: "Subscription Review",
      description:
        "We flag potentially overlapping services and licenses that need usage verification.",
      result:
        "You receive flagged potential overlaps and unused seats, marked for your verification.",
    },
    {
      icon: ListChecks,
      title: "Action Calendar",
      description:
        "We organize key deadlines and recommended next steps into one prioritized plan.",
      result:
        "You receive a prioritized action list and a calendar file you can import and work from.",
    },
  ],
} as const;

export const deliverablesPreview = {
  eyebrow: "Deliverables",
  title: "Files You Can Actually Use",
  subtitle:
    "No dashboard to log into. You receive a report, a spreadsheet, and a calendar — ready to open, share, and act on.",
  items: [
    {
      kind: "pdf" as const,
      title: "Audit Report (PDF)",
      description:
        "A shareable summary of findings, deadlines, and recommended actions — written for busy owners and managers.",
    },
    {
      kind: "xlsx" as const,
      title: "Contract Register (Excel)",
      description:
        "Your working file — every contract with cost, term, renewal date, notice deadline, and source reference.",
    },
    {
      kind: "ics" as const,
      title: "Renewal Calendar (.ics)",
      description:
        "Deadlines where you already work — import once and see every renewal and notice date in your calendar.",
    },
  ],
  ctaLabel: "Take the sample report tour",
  href: "/sample-report",
} as const;

export const whyUs = {
  eyebrow: "Why RenewalAudit",
  title: "A Focused Review — Not Another Tool to Manage",
  subtitle:
    "Software tells you what you already know. A document review tells you what you signed — and what to do about it.",
  items: [
    {
      icon: BookMarked,
      title: "Source-referenced results",
      description:
        "Every key data point cites the contract or invoice it came from — you can verify anything in seconds.",
    },
    {
      icon: SearchCheck,
      title: "Unconfirmed data is marked",
      description:
        "Anything we could not confirm is clearly flagged, so you always know what needs your check.",
    },
    {
      icon: Table,
      title: "Files, not software",
      description:
        "You get a PDF, a spreadsheet, and a calendar file. Nothing to install, nothing to maintain.",
    },
    {
      icon: ListOrdered,
      title: "One-time, fixed scope",
      description:
        "You know the price, the document limit, and the exact deliverables before we start.",
    },
  ],
} as const;

export const security = {
  eyebrow: "Security & Privacy",
  title: "Your Documents Stay Yours",
  subtitle:
    "How we handle your documents — stated as practices, not promises:",
  items: [
    {
      icon: Lock,
      title: "Secure upload, only after agreement",
      description:
        "You share documents through a secure upload link we send after the quotation is approved — never by open email attachments.",
    },
    {
      icon: ShieldCheck,
      title: "Access limited to your auditor",
      description:
        "Only the person preparing your audit works with your files. We never ask for account logins or passwords.",
    },
    {
      icon: CalendarRange,
      title: "Deletion after delivery",
      description:
        "Audit documents are deleted within 30 days after delivery, as stated in our Privacy Policy.",
    },
    {
      icon: Files,
      title: "No selling, no reuse",
      description:
        "Your documents are used only to prepare your audit. We do not sell data or reuse your documents for any other purpose.",
    },
  ],
  policyLink: { label: "Read the full Privacy Policy", href: "/privacy" },
} as const;

export const process = {
  eyebrow: "How It Works",
  title: "From Scattered Documents to a Clear Plan",
  subtitle:
    "Four simple steps — you provide the documents, we return an organized picture of your commitments.",
  steps: [
    {
      title: "Submit Your Request",
      description:
        "Choose a package and tell us about your company and the documents you want reviewed.",
    },
    {
      title: "Share Your Documents Securely",
      description:
        "After we agree on scope, you receive secure upload instructions for your files.",
    },
    {
      title: "We Review Your Documents",
      description:
        "We read the fine print: terms, costs, renewal dates, and cancellation notice periods.",
    },
    {
      title: "Receive Your Audit Results",
      description:
        "You get your report, spreadsheet, and calendar (per package), with clear next steps.",
    },
  ],
  turnaroundNote:
    "Target turnaround: 3 business days after all required files are received, depending on volume and complexity.",
} as const;

export const samplePreview = {
  eyebrow: "Sample Report",
  title: "See Exactly What You Will Get",
  subtitle:
    "No vague promises — here is what an audit looks like: a clear register, tracked deadlines, and prioritized actions.",
  linkLabel: "View the full sample report",
  href: "/sample-report",
} as const;

export const finalCta = {
  title: "Know What's Coming Before It Renews.",
  subtitle:
    "Start with a free review of up to two documents. See the renewal and pricing issues worth addressing before deciding on a wider audit.",
  buttonLabel: "Get a Free 2-Document Review",
  href: "/request-audit",
} as const;
