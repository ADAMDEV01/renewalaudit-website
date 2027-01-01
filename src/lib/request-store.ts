import { createHash, randomInt } from "node:crypto";
import { Redis } from "@upstash/redis";
import type { AuditRequestData } from "@/lib/validations";

/**
 * Request persistence — the FIRST step of submission, before any email.
 *
 * Primary store: Upstash Redis (serverless-friendly, works on Vercel).
 * Fallback: in-memory Map for local development without configuration.
 *   ⚠ In-memory data does not survive restarts or multiple instances —
 *   configure Upstash in production.
 *
 * Each request is stored with a status field so an internal dashboard can
 * be added later without a migration:
 *   New → Quoted → Approved → In Review → Delivered
 *
 * Retries are idempotent: an identical payload submitted again within the
 * dedupe window (1 hour) returns the SAME reference instead of creating a
 * duplicate record.
 */

export const REQUEST_STATUSES = [
  "New",
  "Quoted",
  "Approved",
  "In Review",
  "Delivered",
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export type EmailStatus = "pending" | "sent" | "failed";

export type StoredRequest = {
  reference: string;
  data: AuditRequestData;
  status: RequestStatus;
  emailStatus: EmailStatus;
  emailError?: string;
  createdAt: string;
  updatedAt: string;
};

const REFERENCE_PREFIX = "RA-";
const REFERENCE_LENGTH = 6;
/** Ambiguity-free alphabet (no 0/O, 1/I/L). */
const REFERENCE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const DEDUPE_TTL_SECONDS = 60 * 60; // 1 hour
const REQUEST_RETENTION_TTL_SECONDS = 60 * 60 * 24 * 365; // 12 months

function remainingRetentionTtl(record: StoredRequest): number {
  const ageSeconds = Math.floor((Date.now() - Date.parse(record.createdAt)) / 1000);
  return Math.max(1, REQUEST_RETENTION_TTL_SECONDS - ageSeconds);
}

const KEY_PREFIX = "renewalaudit:request";
const DEDUPE_PREFIX = "renewalaudit:dedupe";

const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

const redis =
  upstashUrl && upstashToken
    ? new Redis({ url: upstashUrl, token: upstashToken })
    : null;

if (!redis) {
  console.warn(
    "Request store: UPSTASH_REDIS_REST_URL/TOKEN not set — using an in-memory fallback. " +
      "Requests will NOT persist across restarts. Configure Upstash in production.",
  );
}

/** In-memory fallback (single-instance, local development only). */
const memoryRequests = new Map<string, StoredRequest>();
const memoryDedupe = new Map<string, string>();

function makeReference(): string {
  let code = "";
  for (let i = 0; i < REFERENCE_LENGTH; i++) {
    code += REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)];
  }
  return `${REFERENCE_PREFIX}${code}`;
}

/** Stable hash of the payload — identical data ⇒ identical key. */
function payloadHash(data: AuditRequestData): string {
  const normalized = {
    companyName: data.companyName.trim().toLowerCase(),
    email: data.email.trim().toLowerCase(),
    country: data.country.trim().toLowerCase(),
    reviewScope: data.reviewScope,
    estimatedDocuments: data.estimatedDocuments,
    serviceType: data.serviceType,
    preferredPackage: data.preferredPackage,
    additionalDetails: (data.additionalDetails ?? "").trim(),
  };
  return createHash("sha256").update(JSON.stringify(normalized)).digest("hex");
}

export type SaveResult = {
  reference: string;
  /** True when an identical request already existed (retry). */
  existing: boolean;
};

/**
 * Persists the request and returns its reference. Identical payloads inside
 * the dedupe window return the original reference — no duplicates.
 */
export async function saveRequest(
  data: AuditRequestData,
): Promise<SaveResult> {
  if (!redis && process.env.NODE_ENV === "production") {
    throw new Error("Request persistence is not configured for production.");
  }

  const hash = payloadHash(data);
  const dedupeKey = `${DEDUPE_PREFIX}:${hash}`;
  const now = new Date().toISOString();

  if (redis) {
    const existingRef = await redis.get<string>(dedupeKey);
    if (existingRef) {
      return { reference: existingRef, existing: true };
    }

    for (let attempt = 0; attempt < 5; attempt++) {
      const reference = makeReference();
      const record: StoredRequest = {
        reference,
        data,
        status: "New",
        emailStatus: "pending",
        createdAt: now,
        updatedAt: now,
      };
      const set = await redis.set(`${KEY_PREFIX}:${reference}`, record, {
        nx: true,
        ex: REQUEST_RETENTION_TTL_SECONDS,
      });
      if (set === "OK") {
        await redis.set(dedupeKey, reference, { ex: DEDUPE_TTL_SECONDS });
        return { reference, existing: false };
      }
      // Collision — try a new reference.
    }
    throw new Error("Could not allocate a unique reference number.");
  }

  const existingRef = memoryDedupe.get(dedupeKey);
  if (existingRef) {
    return { reference: existingRef, existing: true };
  }

  const reference = makeReference();
  const record: StoredRequest = {
    reference,
    data,
    status: "New",
    emailStatus: "pending",
    createdAt: now,
    updatedAt: now,
  };
  memoryRequests.set(reference, record);
  memoryDedupe.set(dedupeKey, reference);
  return { reference, existing: false };
}

export async function getRequest(
  reference: string,
): Promise<StoredRequest | null> {
  if (redis) {
    return (await redis.get<StoredRequest>(`${KEY_PREFIX}:${reference}`)) ?? null;
  }
  return memoryRequests.get(reference) ?? null;
}

/** Records whether the notification emails were sent for this request. */
export async function markEmailStatus(
  reference: string,
  emailStatus: EmailStatus,
  error?: string,
): Promise<void> {
  const key = `${KEY_PREFIX}:${reference}`;

  if (redis) {
    const record = await redis.get<StoredRequest>(key);
    if (record) {
      record.emailStatus = emailStatus;
      record.emailError = error;
      record.updatedAt = new Date().toISOString();
      await redis.set(key, record, { ex: remainingRetentionTtl(record) });
    }
    return;
  }

  const record = memoryRequests.get(reference);
  if (record) {
    record.emailStatus = emailStatus;
    record.emailError = error;
    record.updatedAt = new Date().toISOString();
  }
}

/**
 * Status transition for future internal use (dashboard / manual updates).
 * Validates transitions so statuses stay meaningful.
 */
export async function updateRequestStatus(
  reference: string,
  status: RequestStatus,
): Promise<boolean> {
  const key = `${KEY_PREFIX}:${reference}`;

  if (redis) {
    const record = await redis.get<StoredRequest>(key);
    if (!record) return false;
    const from = REQUEST_STATUSES.indexOf(record.status);
    const to = REQUEST_STATUSES.indexOf(status);
    if (to < from) return false; // no backwards transitions
    record.status = status;
    record.updatedAt = new Date().toISOString();
    await redis.set(key, record, { ex: remainingRetentionTtl(record) });
    return true;
  }

  const record = memoryRequests.get(reference);
  if (!record) return false;
  const from = REQUEST_STATUSES.indexOf(record.status);
  const to = REQUEST_STATUSES.indexOf(status);
  if (to < from) return false;
  record.status = status;
  record.updatedAt = new Date().toISOString();
  return true;
}
