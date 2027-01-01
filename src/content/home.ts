import {
  AlarmClockOff, BookMarked, CalendarClock, CalendarRange, ClipboardList,
  Copy, FileSearch, Files, Layers, ListChecks, ListOrdered, RefreshCw,
  SearchCheck, Table, TrendingUp, type LucideIcon,
} from "lucide-react";

/** Homepage content and presentation metadata. */
export const hero = {
  eyebrow: "Independent contract & subscription review",
  title: "Know what your business is committed to.",
  subtitle: "We turn scattered contracts and subscription records into a clear, source-referenced view of recurring costs, renewal dates, notice periods, and actions to consider.",
  primaryCta: { label: "Request an Audit", href: "/request-audit" },
  secondaryCta: { label: "Explore a Sample Report", href: "/sample-report" },
  highlights: [
    { icon: FileSearch, title: "Contract Review", description: "Key terms, costs, and dates extracted and organized." },
    { icon: CalendarClock, title: "Renewal Tracking", description: "Renewal dates and notice deadlines brought into one view." },
    { icon: TrendingUp, title: "Cost Visibility", description: "Understand what you pay, to whom, and when it renews." },
  ],
} as const;

export type ProblemCard = { icon: LucideIcon; title: string; description: string };

export const problem = {
  eyebrow: "The hidden cost of staying unorganized",
  title: "Important commitments are easy to miss.",
  subtitle: "When agreements are spread across inboxes, shared drives, and departments, the details that matter can be difficult to see in time.",
  cards: [
    { icon: AlarmClockOff, title: "Missed notice periods", description: "A cancellation window can close before the right person knows a decision is needed." },
    { icon: RefreshCw, title: "Automatic renewals", description: "Contracts may roll into another term unless action is taken within the required window." },
    { icon: Files, title: "Scattered information", description: "Costs, dates, and terms are spread across documents with no single working view." },
    { icon: Layers, title: "Potential overlap", description: "Similar services, duplicate tools, or unused seats may deserve a closer look." },
  ] satisfies ProblemCard[],
} as const;

export const services = {
  eyebrow: "What we review",
  title: "One review. A clearer picture of your commitments.",
  subtitle: "A focused, one-time service that turns business documents into a structured overview — not another platform to manage.",
  items: [
    { icon: ClipboardList, title: "Contract inventory", description: "Organize agreements, subscriptions, suppliers, costs, and key terms into one structured register." },
    { icon: CalendarClock, title: "Renewal and notice review", description: "Identify renewal dates, notice periods, and the dates that may require a decision." },
    { icon: SearchCheck, title: "Subscription overlap review", description: "Flag potentially overlapping services and licenses for your team to verify." },
    { icon: ListChecks, title: "Prioritized action plan", description: "Bring the most time-sensitive items forward with clear, practical next steps." },
  ],
} as const;

export const deliverables = {
  eyebrow: "Your deliverables",
  title: "A practical set of files your team can use.",
  subtitle: "Clear outputs, organized for review and follow-through. No software to install and no new account to manage.",
  items: [
    { icon: Table, title: "Consolidated contract register", description: "A structured spreadsheet of the documents, services, costs, and terms reviewed." },
    { icon: CalendarClock, title: "Renewal and deadline report", description: "Renewal dates and notice deadlines presented clearly." },
    { icon: Copy, title: "Potential overlap review", description: "Services that may overlap, flagged for your verification." },
    { icon: CalendarRange, title: "Renewal calendar", description: "An importable calendar file, included with eligible packages." },
    { icon: ListOrdered, title: "Prioritized action list", description: "Items to confirm, review, or discuss, organized by urgency." },
    { icon: BookMarked, title: "Source references", description: "Key data points traced back to the relevant contract or invoice." },
  ],
  proofNote: "Key data points are traced to their source. Anything that cannot be confirmed from the supplied documents is marked for verification.",
  packageNote: "The exact deliverables depend on the package and agreed scope. Review the package details before submitting.",
  sampleLink: { label: "Explore the illustrative sample report", href: "/sample-report" },
} as const;

export const process = {
  eyebrow: "A clear process",
  title: "From scattered documents to a clear plan.",
  subtitle: "You stay in control at every stage. We agree the scope before documents are shared or work begins.",
  steps: [
    { title: "Tell us what you need", description: "Share your company details, document estimate, and preferred package. No documents are needed yet." },
    { title: "Confirm scope and quotation", description: "We review the request and send a fixed quotation and next steps for your approval." },
    { title: "Share documents securely", description: "After approval and the agreed deposit, we provide instructions for sharing the required files." },
    { title: "Receive your results", description: "We deliver the agreed report and supporting files with source references and prioritized next steps." },
  ],
  turnaroundNote: "Target turnaround is 3 business days after all required files are received. Actual timing depends on document volume, quality, and complexity; the confirmed timeline is agreed with your quotation.",
} as const;

export const samplePreview = {
  eyebrow: "See the work before you buy",
  title: "Preview the kind of clarity you can expect.",
  subtitle: "Explore an illustrative report showing how a contract register, renewal deadlines, and prioritized actions can be presented. The sample uses fictional data, not client records.",
  linkLabel: "View the illustrative sample report",
  href: "/sample-report",
} as const;

export const finalCta = {
  title: "Make your next renewal a considered decision.",
  subtitle: "Start with a short request. We will review your scope and explain the next steps before you share documents or commit to the audit.",
  buttonLabel: "Discuss Your Audit",
  href: "/request-audit",
} as const;
