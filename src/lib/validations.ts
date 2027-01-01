import { z } from "zod";

/**
 * Shared audit-request schema — used by the client form (React Hook Form)
 * and by the POST /api/audit-request route handler. One source of truth.
 */

export const documentEstimates = [
  "up-to-10",
  "11-25",
  "26-50",
  "more-than-50",
] as const;

export const packageOptions = [
  "starter",
  "business",
  "complete",
  "custom",
] as const;

export const reviewScopes = ["contracts", "subscriptions", "both"] as const;

export type DocumentEstimate = (typeof documentEstimates)[number];
export type PackageOption = (typeof packageOptions)[number];
export type ReviewScope = (typeof reviewScopes)[number];

export const auditRequestSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(100, "Please keep your company name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your business email.")
    .email("Please enter a valid email address.")
    .max(200, "Please enter a shorter email address."),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(60, "Please keep your country under 60 characters."),
  estimatedDocuments: z.enum(documentEstimates, {
    message: "Please choose an estimated document count.",
  }),
  preferredPackage: z.enum(packageOptions, {
    message: "Please choose a package.",
  }),
  reviewScope: z.enum(reviewScopes, {
    message: "Please choose what you want reviewed.",
  }),
  additionalDetails: z
    .string()
    .trim()
    .max(2000, "Please keep the details under 2,000 characters.")
    .optional()
    .default(""),
  /**
   * Hidden anti-spam field. The schema accepts any value (so bots see a
   * normal success); the route handler drops requests where it is filled.
   */
  honeypot: z.string().optional().default(""),
});

export type AuditRequestInput = z.infer<typeof auditRequestSchema>;

export function isValidPackage(value: string): value is PackageOption {
  return (packageOptions as readonly string[]).includes(value);
}
