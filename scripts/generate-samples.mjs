/**
 * Generates the illustrative demo files for /sample-report:
 *   public/sample/demo-contract-register.xlsx
 *   public/sample/demo-audit-report.pdf
 *
 * The .ics calendar is committed directly (plain text).
 *
 * Run via `npm run samples` — also runs automatically before dev/build
 * (see package.json "predev"/"prebuild"). Keep the demo data in sync with
 * src/content/sample-report.ts.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ExcelJS from "exceljs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "sample");

const NAVY = "FF101C2C";

const records = [
  { id: "R-01", vendor: "Figma Tools Inc.", service: "Design Tool", term: "Team plan — 12 seats", cost: 1680, renews: "Feb 14, 2027", noticeBy: "Jan 30, 2027", status: "Review", source: "Contract, p. 4" },
  { id: "R-02", vendor: "Pipeline CRM Ltd.", service: "CRM Platform", term: "Growth plan — 10 seats", cost: 2400, renews: "Mar 02, 2027", noticeBy: "Jan 31, 2027", status: "Tracked", source: "Order form §3" },
  { id: "R-03", vendor: "Cumulus Systems", service: "Cloud Service", term: "Storage & compute", cost: 3600, renews: "Mar 18, 2027", noticeBy: "Mar 03, 2027", status: "Verify", source: "Invoice #1182" },
  { id: "R-04", vendor: "Chatterly Inc.", service: "Team Messaging App", term: "Business plan", cost: 1200, renews: "Mar 27, 2027", noticeBy: "Mar 12, 2027", status: "Tracked", source: "Contract, p. 2" },
  { id: "R-05", vendor: "SignFlow Ltd.", service: "E-signature Tool", term: "Standard plan", cost: 660, renews: "May 09, 2027", noticeBy: "Apr 24, 2027", status: "Confirmed", source: "Contract, p. 3" },
  { id: "R-06", vendor: "Metrix Analytics", service: "Analytics Tool", term: "Pro plan", cost: 1080, renews: "Jun 15, 2027", noticeBy: "May 31, 2027", status: "Tracked", source: "Order form §1" },
  { id: "R-07", vendor: "Boardwise Ltd.", service: "Project Management Suite", term: "Team plan — 15 seats", cost: 1800, renews: "Jul 01, 2027", noticeBy: "Jun 16, 2027", status: "Verify", source: "Contract, p. 2" },
  { id: "R-08", vendor: "KeySafe Inc.", service: "Password Manager", term: "Business plan — 20 seats", cost: 480, renews: "Jul 22, 2027", noticeBy: "Jul 07, 2027", status: "Tracked", source: "Order form §2" },
  { id: "R-09", vendor: "Mailpilot Ltd.", service: "Email Marketing Platform", term: "Growth tier — 25k contacts", cost: 960, renews: "Aug 05, 2027", noticeBy: "Jul 21, 2027", status: "Review", source: "Invoice #2043" },
  { id: "R-10", vendor: "Videonet Inc.", service: "Video Conferencing", term: "Business plan", cost: 1320, renews: "Aug 19, 2027", noticeBy: "Aug 04, 2027", status: "Unconfirmed", source: "Renewal email" },
  { id: "R-11", vendor: "Pixelbase Co.", service: "Stock Photo Library", term: "Team subscription", cost: 360, renews: "Sep 02, 2027", noticeBy: "Aug 18, 2027", status: "Tracked", source: "Contract, p. 1" },
  { id: "R-12", vendor: "Hostworks Ltd.", service: "CMS Hosting", term: "Managed hosting", cost: 2280, renews: "Sep 14, 2027", noticeBy: "Aug 30, 2027", status: "Tracked", source: "Contract, p. 5" },
  { id: "R-13", vendor: "Inkline Design", service: "Design Tool (secondary)", term: "Pro plan — 3 seats", cost: 540, renews: "Sep 30, 2027", noticeBy: "Sep 15, 2027", status: "Verify", source: "Order form §1" },
  { id: "R-14", vendor: "Taskly Inc.", service: "Task Automation Service", term: "Standard plan", cost: 720, renews: "Oct 12, 2027", noticeBy: "Sep 27, 2027", status: "Tracked", source: "Contract, p. 2" },
  { id: "R-15", vendor: "Ledgerline Ltd.", service: "Invoice Software", term: "Business plan", cost: 840, renews: "Nov 03, 2027", noticeBy: "Oct 19, 2027", status: "Confirmed", source: "Contract, p. 3" },
  { id: "R-16", vendor: "Clockwork Systems", service: "Time Tracking", term: "Team plan — 18 seats", cost: 648, renews: "Nov 25, 2027", noticeBy: "Nov 10, 2027", status: "Tracked", source: "Order form §2" },
  { id: "R-17", vendor: "UptimeWatch Inc.", service: "Website Monitoring", term: "Pro plan", cost: 300, renews: "Dec 08, 2027", noticeBy: "Nov 23, 2027", status: "Tracked", source: "Contract, p. 1" },
  { id: "R-18", vendor: "Coursely Ltd.", service: "Knowledge Base", term: "Team plan", cost: 588, renews: "Dec 20, 2027", noticeBy: "Dec 05, 2027", status: "Tracked", source: "Order form §1" },
];

const priceIncreaseFinding = "Previous invoice: $2,400/year. Renewal quote: $2,760/year — a $360 (15%) increase. Confirm the contractual basis before renewal.";
const negotiationEmail = "Subject: Request to review the proposed renewal price\\n\\nHello,\\n\\nWe noticed the annual price has increased from $2,400 to $2,760. Could you explain the basis for this 15% increase and consider maintaining the previous rate or offering a more suitable tier?\\n\\nThank you.";

const actions = [
  { priority: "High", action: "Decide on the Design Tool renewal — cancellation notice is due by Jan 30.", due: "By Jan 30" },
  { priority: "High", action: "Verify Cloud Service usage and tier before the notice deadline.", due: "By Mar 03" },
  { priority: "Medium", action: "Check CRM Platform seat count against active users.", due: "Before Jan 31" },
  { priority: "Medium", action: "Confirm the Team Messaging App plan size against current headcount.", due: "Before Mar 12" },
  { priority: "Low", action: "Review the E-signature Tool plan at renewal — usage appears stable.", due: "By May 09" },
];

async function generateXlsx() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "RenewalAudit (demo)";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("Contract Register", {
    views: [{ state: "frozen", ySplit: 1 }],
  });

  sheet.columns = [
    { header: "ID", key: "id", width: 8 },
    { header: "Vendor", key: "vendor", width: 22 },
    { header: "Service", key: "service", width: 26 },
    { header: "Term", key: "term", width: 26 },
    { header: "Cost (USD/yr)", key: "cost", width: 14, style: { numFmt: '"$"#,##0' } },
    { header: "Renews", key: "renews", width: 15 },
    { header: "Notice By", key: "noticeBy", width: 15 },
    { header: "Status", key: "status", width: 13 },
    { header: "Source", key: "source", width: 18 },
  ];

  for (const record of records) {
    const row = sheet.addRow(record);
    row.alignment = { vertical: "middle" };
  }

  // Header styling
  const header = sheet.getRow(1);
  header.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
  for (let i = 1; i <= 9; i++) {
    header.getCell(i).fill = { type: "pattern", pattern: "solid", fgColor: { argb: NAVY } };
  }
  header.height = 22;

  // Status colors
  for (const row of sheet.getRows(2, records.length) ?? []) {
    const status = String(row.getCell("status").value ?? "");
    const cell = row.getCell("status");
    if (status === "Review") {
      cell.font = { bold: true, color: { argb: "FF92400E" } };
    } else if (status === "Verify") {
      cell.font = { bold: true, color: { argb: "FF1D4ED8" } };
    } else if (status === "Unconfirmed") {
      cell.font = { bold: true, color: { argb: "FF6B7280" }, italic: true };
    } else {
      cell.font = { bold: true, color: { argb: "FF1F6B5C" } };
    }
  }

  sheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: 1, column: 9 },
  };

  // Summary sheet
  const summary = workbook.addWorksheet("Action List");
  summary.columns = [
    { header: "Priority", key: "priority", width: 12 },
    { header: "Action", key: "action", width: 70 },
    { header: "Due", key: "due", width: 14 },
  ];
  for (const action of actions) summary.addRow(action);
  const summaryHeader = summary.getRow(1);
  summaryHeader.font = { bold: true, color: { argb: "FFFFFFFF" } };
  for (let i = 1; i <= 3; i++) {
    summaryHeader.getCell(i).fill = { type: "pattern", pattern: "solid", fgColor: { argb: NAVY } };
  }

  const buffer = await workbook.xlsx.writeBuffer();
  await writeFile(join(OUT_DIR, "demo-contract-register.xlsx"), Buffer.from(buffer));
  console.log("✓ demo-contract-register.xlsx");
}

async function generatePdf() {
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const navy = rgb(0x10 / 255, 0x1c / 255, 0x2c / 255);
  const slate = rgb(0x3a / 255, 0x4f / 255, 0x66 / 255);
  const accent = rgb(0x1f / 255, 0x6b / 255, 0x5c / 255);
  const amber = rgb(0x92 / 255, 0x40 / 255, 0x0e / 255);
  const mist = rgb(0xea / 255, 0xf0 / 255, 0xf5 / 255);

  const width = 595.28; // A4
  const height = 841.89;
  const margin = 50;
  let page = pdf.addPage([width, height]);
  let y = 0;

  const text = (str, { x, size = 10, font = regular, color = slate } = {}) => {
    page.drawText(str, { x, y, size, font, color });
  };

  const ensureSpace = (needed) => {
    if (y - needed < margin) {
      page = pdf.addPage([width, height]);
      y = height - margin;
    }
  };

  // Cover band
  page.drawRectangle({ x: 0, y: height - 110, width, height: 110, color: navy });
  y = height - 48;
  text("RENEWALAUDIT — SAMPLE", { x: margin, size: 9, font: bold, color: accent });
  y -= 22;
  text("Renewal & Deadline Report", { x: margin, size: 20, font: bold, color: rgb(1, 1, 1) });
  y -= 16;
  text("DEMO DATA — All names, figures, and dates are illustrative.", {
    x: margin, size: 8, color: rgb(0.9, 0.9, 0.9),
  });

  y = height - 140;

  // Overview
  text("Overview", { x: margin, size: 14, font: bold, color: navy });
  y -= 20;
  const stats = [
    "18 records reviewed",
    "4 upcoming renewals",
    "2 terms requiring review",
    "3 potential overlaps",
  ];
  stats.forEach((stat) => {
    text(`•  ${stat}`, { x: margin });
    y -= 15;
  });

  y -= 12;
  text("Upcoming Renewal Deadlines", { x: margin, size: 14, font: bold, color: navy });
  y -= 20;
  const renewals = [
    ["Design Tool", "Feb 14", "Review"],
    ["CRM Platform", "Mar 02", "Tracked"],
    ["Cloud Service", "Mar 18", "Verify"],
    ["Team Messaging App", "Mar 27", "Tracked"],
  ];
  renewals.forEach(([service, date, status]) => {
    text(`${service.padEnd(24)}${date.padEnd(10)}`, { x: margin });
    const statusWidth = bold.widthOfTextAtSize(status, 10);
    page.drawText(status, { x: width - margin - statusWidth, y, size: 10, font: bold, color: status === "Review" ? amber : accent });
    y -= 16;
  });

  y -= 12;
  text("Prioritized Action List", { x: margin, size: 14, font: bold, color: navy });
  y -= 20;
  actions.forEach((action, i) => {
    ensureSpace(46);
    text(`${i + 1}.  [${action.priority}]`, { x: margin, size: 10, font: bold, color: navy });
    y -= 13;
    const words = action.action.split(" ");
    let line = "";
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (regular.widthOfTextAtSize(candidate, 10) > width - margin * 2 - 10) {
        text(line, { x: margin + 10 });
        y -= 13;
        ensureSpace(34);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) text(line, { x: margin + 10 });
    y -= 13;
    text(`Due: ${action.due}`, { x: margin + 10, size: 9, color: slate });
    y -= 20;
  });

  ensureSpace(145);
  text("Price Increase Check — CRM Platform", { x: margin, size: 14, font: bold, color: navy });
  y -= 20;
  text(priceIncreaseFinding, { x: margin, size: 9 });
  y -= 34;
  text("Ready-to-send negotiation email (example)", { x: margin, size: 11, font: bold, color: navy });
  y -= 18;
  for (const emailLine of negotiationEmail.split("\\n")) {
    ensureSpace(24);
    text(emailLine.slice(0, 100), { x: margin, size: 8 });
    y -= 12;
  }

  ensureSpace(120);
  text("Notes", { x: margin, size: 14, font: bold, color: navy });
  y -= 18;
  const note =
    "Every key data point in a real report links to its source in the contract or invoice. Anything that could not be confirmed is clearly marked as unconfirmed.";
  const words = note.split(" ");
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (regular.widthOfTextAtSize(candidate, 9) > width - margin * 2) {
      text(line, { x: margin, size: 9 });
      y -= 12;
      ensureSpace(30);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) text(line, { x: margin, size: 9 });

  // Footer on every page
  const pages = pdf.getPages();
  pages.forEach((p, i) => {
    p.drawRectangle({ x: 0, y: 0, width, height: 28, color: mist });
    p.drawText("RenewalAudit — Sample Report (illustrative demo data)", {
      x: margin, y: 10, size: 7, font: regular, color: slate,
    });
    const label = `Page ${i + 1} of ${pages.length}`;
    p.drawText(label, {
      x: width - margin - regular.widthOfTextAtSize(label, 7),
      y: 10, size: 7, font: regular, color: slate,
    });
  });

  const bytes = await pdf.save();
  await writeFile(join(OUT_DIR, "demo-audit-report.pdf"), bytes);
  console.log("✓ demo-audit-report.pdf");
}

await mkdir(OUT_DIR, { recursive: true });
await generateXlsx();
await generatePdf();
console.log("Demo files generated in", OUT_DIR);
