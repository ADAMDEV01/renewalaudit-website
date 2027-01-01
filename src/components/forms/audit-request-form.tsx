"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  LoaderCircle,
  Pencil,
} from "lucide-react";
import {
  auditRequestSchema,
  documentEstimates,
  packageOptions,
  reviewScopes,
  estimateUpperBounds,
  packageDocumentLimits,
  type AuditRequestInput,
  type DocumentEstimate,
  type PackageOption,
  type ReviewScope,
} from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { packages } from "@/content/pricing";
import {
  requestAudit,
  documentEstimateHints,
  documentEstimateLabels,
  packageHints,
  packageLabels,
  reviewScopeLabels,
} from "@/content/request-audit";
import { cn } from "@/lib/utils";

type FormValues = AuditRequestInput;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-sm font-medium text-red-600">
      {message}
    </p>
  );
}

/** Option-card radio group used for the choice fields. */
function RadioCards({
  name,
  options,
  value,
  errorId,
  onChange,
  recommendedValue,
}: {
  name: string;
  options: {
    value: DocumentEstimate | PackageOption | ReviewScope;
    label: string;
    hint?: string;
  }[];
  value: string | undefined;
  errorId: string;
  onChange: (value: string) => void;
  recommendedValue?: string;
}) {
  return (
    <RadioGroup
      name={name}
      value={value ?? ""}
      onValueChange={onChange}
      aria-describedby={errorId}
      className="grid gap-2 sm:grid-cols-2"
    >
      {options.map((option) => {
        const recommended = option.value === recommendedValue;
        return (
          <label
            key={option.value}
            htmlFor={`${name}-${option.value}`}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-lg border border-navy-100 bg-white p-3.5 transition-colors",
              "hover:border-accent-dark/50 has-[:checked]:border-accent-dark has-[:checked]:bg-accent-light/40",
              recommended &&
                "border-accent-dark/40 ring-1 ring-accent-dark/20",
            )}
          >
            <RadioGroupItem
              value={option.value}
              id={`${name}-${option.value}`}
              className="mt-0.5"
            />
            <span>
              <span className="block text-sm font-medium text-navy">
                {option.label}
                {recommended && (
                  <span className="ml-2 rounded-full bg-accent-light px-2 py-0.5 text-[10px] font-semibold text-accent-dark">
                    Fits your count
                  </span>
                )}
              </span>
              {option.hint && (
                <span className="mt-0.5 block text-xs text-slate-500">
                  {option.hint}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </RadioGroup>
  );
}

type StepId = "company" | "scope" | "count" | "package" | "details" | "review";

const STEPS: { id: StepId; label: string; fields: (keyof FormValues)[] }[] = [
  { id: "company", label: requestAudit.form.steps.company, fields: ["companyName", "email", "country"] },
  { id: "scope", label: requestAudit.form.steps.scope, fields: ["reviewScope"] },
  { id: "count", label: requestAudit.form.steps.count, fields: ["estimatedDocuments"] },
  { id: "package", label: requestAudit.form.steps.package, fields: ["preferredPackage"] },
  { id: "details", label: requestAudit.form.steps.details, fields: ["additionalDetails"] },
  { id: "review", label: requestAudit.form.steps.review, fields: ["consent"] },
];

export function AuditRequestForm({
  defaultPackage,
}: {
  defaultPackage?: PackageOption;
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const formTopRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(auditRequestSchema),
    mode: "onTouched",
    defaultValues: {
      companyName: "",
      email: "",
      country: "",
      reviewScope: undefined,
      estimatedDocuments: undefined,
      preferredPackage: defaultPackage,
      additionalDetails: "",
      consent: false,
      honeypot: "",
    },
  });

  const scopeValue = useWatch({ control, name: "reviewScope" });
  const countValue = useWatch({ control, name: "estimatedDocuments" });
  const packageValue = useWatch({ control, name: "preferredPackage" });
  const consentValue = useWatch({ control, name: "consent" });
  const companyName = useWatch({ control, name: "companyName" });
  const email = useWatch({ control, name: "email" });
  const country = useWatch({ control, name: "country" });
  const additionalDetails = useWatch({ control, name: "additionalDetails" });

  const f = requestAudit.form.fields;
  const isLast = step === STEPS.length - 1;
  const currentLabel = STEPS[step].label;

  /** True when the selected package cannot cover the estimated count. */
  const conflict = useMemo(() => {
    if (!countValue || !packageValue || packageValue === "custom")
      return null;
    const limit = packageDocumentLimits[packageValue];
    const max = estimateUpperBounds[countValue];
    if (limit !== null && max > limit) {
      return { pkg: packageValue, limit };
    }
    return null;
  }, [countValue, packageValue]);

  /** Package recommended for the current count (11–25 → Business). */
  const recommendedPackage: PackageOption | null =
    countValue === "11-25" ? "business" : null;

  const scrollToTop = () => {
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goNext = async () => {
    const valid = await trigger(STEPS[step].fields);
    if (valid) {
      setServerError(null);
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
      scrollToTop();
    }
  };

  const goBack = () => {
    setServerError(null);
    setStep((s) => Math.max(s - 1, 0));
    scrollToTop();
  };

  const jumpTo = (index: number) => {
    setServerError(null);
    setStep(index);
    scrollToTop();
  };

  const handleCountChange = (value: string) => {
    setValue("estimatedDocuments", value as DocumentEstimate, {
      shouldValidate: true,
    });
    // More than 50 documents → custom scope. Preselect Custom for clarity.
    if (value === "more-than-50") {
      setValue("preferredPackage", "custom", { shouldValidate: true });
    }
  };

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const response = await fetch("/api/audit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        const data = (await response.json().catch(() => null)) as {
          reference?: string;
        } | null;
        router.push(
          data?.reference
            ? `/thank-you?ref=${encodeURIComponent(data.reference)}`
            : "/thank-you",
        );
        return;
      }

      let message = "Something went wrong. Please try again.";
      try {
        const data = (await response.json()) as { message?: string };
        if (data?.message) message = data.message;
      } catch {
        // keep the default message
      }
      setServerError(message);
    } catch {
      setServerError(
        "We couldn't reach the server. Please check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const summary = requestAudit.form.review.summaryLabels;
  const selectedPackage = packages.find((pkg) => pkg.id === packageValue);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-8"
      aria-label="Audit request form"
    >
      <div ref={formTopRef} aria-hidden="true" className="h-0" />

      {/* Honeypot — hidden from humans, tempting for bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <Input
          id="company_website"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      {/* Progress indicator */}
      <nav aria-label={requestAudit.form.progressLabel}>
        <ol className="hidden grid-cols-6 gap-1 sm:grid">
          {STEPS.map((s, index) => {
            const state =
              index === step ? "current" : index < step ? "done" : "todo";
            return (
              <li
                key={s.id}
                aria-current={state === "current" ? "step" : undefined}
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                    state === "current" &&
                      "bg-accent-dark text-white ring-4 ring-accent-light",
                    state === "done" && "bg-accent-light text-accent-dark",
                    state === "todo" && "bg-mist text-slate-400",
                  )}
                >
                  {state === "done" ? "✓" : index + 1}
                </span>
                <span
                  className={cn(
                    "text-center text-[11px] font-medium leading-tight",
                    state === "current" ? "text-navy" : "text-slate-400",
                  )}
                >
                  {s.label}
                </span>
              </li>
            );
          })}
        </ol>
        <div className="sm:hidden">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-semibold text-navy">
              Step {step + 1} of {STEPS.length}
            </p>
            <p className="text-sm text-slate-500">{currentLabel}</p>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist">
            <div
              className="h-full rounded-full bg-accent-dark transition-all duration-300"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      </nav>

      {/* Screen-reader step announcement */}
      <p className="sr-only" aria-live="polite">
        Step {step + 1} of {STEPS.length}: {currentLabel}
      </p>

      {/* ── Step 1: Company details ─────────────────────── */}
      {STEPS[step].id === "company" && (
        <fieldset className="space-y-5">
          <legend className="text-lg font-semibold text-navy">
            {requestAudit.form.sections.company}
          </legend>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="companyName">{f.companyName.label}</Label>
              <Input
                id="companyName"
                placeholder={f.companyName.placeholder}
                autoComplete="organization"
                aria-invalid={!!errors.companyName}
                aria-describedby={
                  errors.companyName ? "companyName-error" : "companyName-reason"
                }
                {...register("companyName")}
              />
              <p id="companyName-reason" className="text-xs text-slate-500">
                {f.companyName.reason}
              </p>
              <FieldError
                id="companyName-error"
                message={errors.companyName?.message}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">{f.country.label}</Label>
              <Input
                id="country"
                placeholder={f.country.placeholder}
                autoComplete="country-name"
                aria-invalid={!!errors.country}
                aria-describedby={
                  errors.country ? "country-error" : "country-reason"
                }
                {...register("country")}
              />
              <p id="country-reason" className="text-xs text-slate-500">
                {f.country.reason}
              </p>
              <FieldError id="country-error" message={errors.country?.message} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{f.email.label}</Label>
            <Input
              id="email"
              type="email"
              placeholder={f.email.placeholder}
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : "email-reason"}
              {...register("email")}
            />
            <p id="email-reason" className="text-xs text-slate-500">
              {f.email.reason}
            </p>
            <FieldError id="email-error" message={errors.email?.message} />
          </div>
        </fieldset>
      )}

      {/* ── Step 2: Document types ────────────────────── */}
      {STEPS[step].id === "scope" && (
        <fieldset className="space-y-2">
          <legend className="text-lg font-semibold text-navy">
            {requestAudit.form.sections.scope}
          </legend>
          <p className="text-xs text-slate-500">{f.reviewScope.reason}</p>
          <RadioCards
            name="reviewScope"
            value={scopeValue}
            errorId="reviewScope-error"
            options={reviewScopes.map((scope) => ({
              value: scope,
              label: reviewScopeLabels[scope],
            }))}
            onChange={(value) =>
              setValue("reviewScope", value as ReviewScope, {
                shouldValidate: true,
              })
            }
          />
          <FieldError
            id="reviewScope-error"
            message={errors.reviewScope?.message}
          />
        </fieldset>
      )}

      {/* ── Step 3: Document count ──────────────────────── */}
      {STEPS[step].id === "count" && (
        <fieldset className="space-y-2">
          <legend className="text-lg font-semibold text-navy">
            {requestAudit.form.sections.count}
          </legend>
          <p className="text-xs text-slate-500">{f.estimatedDocuments.reason}</p>
          <RadioCards
            name="estimatedDocuments"
            value={countValue}
            errorId="estimatedDocuments-error"
            options={documentEstimates.map((estimate) => ({
              value: estimate,
              label: documentEstimateLabels[estimate],
              hint: documentEstimateHints[estimate],
            }))}
            onChange={handleCountChange}
            recommendedValue={
              countValue === "11-25" ? "business" : undefined
            }
          />
          <FieldError
            id="estimatedDocuments-error"
            message={errors.estimatedDocuments?.message}
          />
          {countValue === "more-than-50" && (
            <p className="flex items-start gap-2.5 rounded-lg bg-navy-50 p-3 text-sm text-navy">
              {requestAudit.form.suggestions.customRoute}
            </p>
          )}
        </fieldset>
      )}

      {/* ── Step 4: Package ────────────────────────────── */}
      {STEPS[step].id === "package" && (
        <fieldset className="space-y-2">
          <legend className="text-lg font-semibold text-navy">
            {requestAudit.form.sections.package}
          </legend>
          <p className="text-xs text-slate-500">{f.preferredPackage.reason}</p>
          <RadioCards
            name="preferredPackage"
            value={packageValue}
            errorId="preferredPackage-error"
            options={packageOptions.map((option) => ({
              value: option,
              label: packageLabels[option],
              hint: packageHints[option],
            }))}
            onChange={(value) =>
              setValue("preferredPackage", value as PackageOption, {
                shouldValidate: true,
              })
            }
            recommendedValue={recommendedPackage ?? undefined}
          />
          <FieldError
            id="preferredPackage-error"
            message={errors.preferredPackage?.message}
          />
          {countValue === "11-25" && packageValue !== "business" && (
            <p className="flex items-start gap-2.5 rounded-lg bg-accent-light/70 p-3 text-sm text-navy">
              {requestAudit.form.suggestions.business}
            </p>
          )}
          {conflict && (
            <p
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800"
            >
              <CircleAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                aria-hidden="true"
              />
              {requestAudit.form.warnings.conflict(
                conflict.pkg === "starter"
                  ? "Starter"
                  : conflict.pkg === "business"
                    ? "Business"
                    : "Complete",
                conflict.limit,
              )}
            </p>
          )}
        </fieldset>
      )}

      {/* ── Step 5: Extra details ──────────────────────── */}
      {STEPS[step].id === "details" && (
        <fieldset className="space-y-2">
          <legend className="text-lg font-semibold text-navy">
            {requestAudit.form.sections.details}
          </legend>
          <p className="text-xs text-slate-500">
            {f.additionalDetails.reason}
          </p>
          <Textarea
            id="additionalDetails"
            rows={5}
            placeholder={f.additionalDetails.placeholder}
            aria-invalid={!!errors.additionalDetails}
            aria-describedby={
              errors.additionalDetails
                ? "additionalDetails-error"
                : undefined
            }
            {...register("additionalDetails")}
          />
          <FieldError
            id="additionalDetails-error"
            message={errors.additionalDetails?.message}
          />
        </fieldset>
      )}

      {/* ── Step 6: Review ─────────────────────────────── */}
      {STEPS[step].id === "review" && (
        <fieldset className="space-y-6">
          <legend className="text-lg font-semibold text-navy">
            {requestAudit.form.sections.review}
          </legend>
          <p className="text-sm text-slate-500">
            {requestAudit.form.review.subtitle}
          </p>

          <div className="divide-y divide-mist rounded-xl border border-mist bg-navy-50/40">
            {[
              { label: summary.company, value: companyName, stepIndex: 0 },
              { label: summary.email, value: email, stepIndex: 0 },
              { label: summary.country, value: country, stepIndex: 0 },
              {
                label: summary.scope,
                value: scopeValue ? reviewScopeLabels[scopeValue as ReviewScope] : undefined,
                stepIndex: 1,
              },
              {
                label: summary.count,
                value: countValue ? documentEstimateLabels[countValue as DocumentEstimate] : undefined,
                stepIndex: 2,
              },
              {
                label: summary.pkg,
                value: packageValue ? packageLabels[packageValue as PackageOption] : undefined,
                stepIndex: 3,
              },
              {
                label: summary.details,
                value: additionalDetails || summary.none,
                stepIndex: 4,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 break-words text-sm font-medium text-navy">
                    {item.value || "—"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpTo(item.stepIndex)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md text-xs font-medium text-accent-dark hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  {requestAudit.form.review.edit}
                </button>
              </div>
            ))}

            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  {requestAudit.form.review.priceLabel}
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy">
                  {selectedPackage?.price !== null && selectedPackage?.price !== undefined
                    ? `$${selectedPackage.price} — one-time`
                    : requestAudit.form.review.customPrice}
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpTo(3)}
                className="inline-flex shrink-0 items-center gap-1 rounded-md text-xs font-medium text-accent-dark hover:underline"
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
                {requestAudit.form.review.edit}
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            {requestAudit.form.review.priceNote}
          </p>

          {conflict && (
            <p
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800"
            >
              <CircleAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                aria-hidden="true"
              />
              {requestAudit.form.warnings.conflict(
                conflict.pkg === "starter"
                  ? "Starter"
                  : conflict.pkg === "business"
                    ? "Business"
                    : "Complete",
                conflict.limit,
              )}
            </p>
          )}

          <div>
            <label
              htmlFor="consent"
              className="flex cursor-pointer items-start gap-3"
            >
              <input
                id="consent"
                type="checkbox"
                checked={consentValue ?? false}
                onChange={(event) =>
                  setValue("consent", event.target.checked, {
                    shouldValidate: true,
                  })
                }
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                className="mt-0.5 h-4 w-4 rounded border-navy-100 accent-accent-dark"
              />
              <span className="text-sm leading-relaxed text-slate-600">
                {f.consent.label}
              </span>
            </label>
            {errors.consent && (
              <FieldError
                id="consent-error"
                message={errors.consent.message}
              />
            )}
          </div>
        </fieldset>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4"
        >
          <CircleAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-red-700">{serverError}</p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        {step > 0 ? (
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            disabled={submitting}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {f.back}
          </Button>
        ) : (
          <span aria-hidden="true" />
        )}

        {isLast ? (
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting && (
              <LoaderCircle
                className="h-4 w-4 animate-spin"
                aria-hidden="true"
              />
            )}
            {submitting ? f.submitting : f.submit}
          </Button>
        ) : (
          <Button type="button" size="lg" onClick={goNext}>
            {f.next}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      <p className="text-center text-xs leading-relaxed text-slate-500">
        {requestAudit.form.successNote}
      </p>
    </form>
  );
}
