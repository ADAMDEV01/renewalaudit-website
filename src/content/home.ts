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
  RefreshCw,
  SearchCheck,
  Table,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/**
 * Homepage copy. Icons are paired with their copy here so components stay
 * purely presentational.
 */

export const hero = {
  eyebrow: "Contract & Subscription Audit",
  title: "Take Control of Your Recurring Business Costs.",
  subtitle:
    "We review your contracts and subscriptions, identify renewal risks, and organize your upcoming obligations into one clear, actionable report.",
  primaryCta: { label: "Request an Audit", href: "/request-audit" },
  secondaryCta: { label: "View Sample Report", href: "/sample-report" },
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
    },
    {
      icon: CalendarClock,
      title: "Renewal Risk Review",
      description:
        "We identify upcoming renewal dates and the cancellation notice deadlines that come before them.",
    },
    {
      icon: SearchCheck,
      title: "Subscription Review",
      description:
        "We flag potentially overlapping services and licenses that need usage verification.",
    },
    {
      icon: ListChecks,
      title: "Action Calendar",
      description:
        "We organize key deadlines and recommended next steps into one prioritized plan.",
    },
  ],
} as const;

export const deliverables = {
  eyebrow: "Deliverables",
  title: "What You Receive",
  subtitle:
    "A ready-to-use set of files. No software to install, no accounts to manage.",
  items: [
    {
      icon: Table,
      title: "Consolidated Contract Register",
      description:
        "Every contract and subscription in one structured spreadsheet.",
    },
    {
      icon: CalendarClock,
      title: "Renewal & Cancellation Deadline Report",
      description: "Renewal dates and notice deadlines in one clear document.",
    },
    {
      icon: Copy,
      title: "Potential Duplicate Subscription Review",
      description: "Services that may overlap, marked for your verification.",
    },
    {
      icon: CalendarRange,
      title: "Upcoming Renewal Calendar",
      description:
        "A calendar file you can import into the tools you already use.",
    },
    {
      icon: ListOrdered,
      title: "Prioritized Action List",
      description:
        "What to confirm, cancel, or renegotiate — sorted by urgency.",
    },
    {
      icon: BookMarked,
      title: "Source References",
      description:
        "Key data points traced back to the contract or invoice they came from.",
    },
  ],
  proofNote:
    "Every key data point links to its source in the contract or invoice. Anything we could not confirm is clearly marked as unconfirmed — you always know what is verified and what needs your check.",
  packageNote:
    "Deliverables vary by package — see Pricing for what is included in each.",
  sampleLink: { label: "See the full sample report", href: "/sample-report" },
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
    "Send us your documents and get a clear picture of your commitments — before the next renewal catches you off guard.",
  buttonLabel: "Request Your Audit",
  href: "/request-audit",
} as const;
