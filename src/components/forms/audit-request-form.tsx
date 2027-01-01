"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, LoaderCircle } from "lucide-react";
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
  return <p id={id} role="alert" className="text-sm font-medium text-red-600">{message}</p>;
}

function RadioCards({
  name, options, value, errorId, onChange, recommendedValue,
}: {
  name: string;
  options: { value: DocumentEstimate | PackageOption | ReviewScope; label: string; hint?: string }[];
  value: string | undefined;
  errorId: string;
  onChange: (value: string) => void;
  recommendedValue?: string;
}) {
  return (
    <RadioGroup name={name} value={value ?? ""} onValueChange={onChange} aria-describedby={errorId} className="grid gap-2 sm:grid-cols-2">
      {options.map((option) => {
        const recommended = option.value === recommendedValue;
        return (
          <label key={option.value} htmlFor={`${name}-${option.value}`} className={cn(
            "flex cursor-pointer items-start gap-3 rounded-lg border border-navy-100 bg-white p-3.5 transition-colors",
            "hover:border-accent-dark/50 has-[:checked]:border-accent-dark has-[:checked]:bg-accent-light/40",
            recommended && "border-accent-dark/40 ring-1 ring-accent-dark/20",
          )}>
            <RadioGroupItem value={option.value} id={`${name}-${option.value}`} className="mt-0.5" />
            <span>
              <span className="block text-sm font-medium text-navy">
                {option.label}
                {recommended && <span className="ml-2 rounded-full bg-accent-light px-2 py-0.5 text-[10px] font-semibold text-accent-dark">Recommended</span>}
              </span>
              {option.hint && <span className="mt-0.5 block text-xs text-slate-500">{option.hint}</span>}
            </span>
          </label>
        );
      })}
    </RadioGroup>
  );
}

export function AuditRequestForm({ defaultPackage, service }: { defaultPackage?: PackageOption; service?: "before-you-sign" }) {
  const isBeforeYouSign = service === "before-you-sign";
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const {
    register, handleSubmit, setValue, control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(auditRequestSchema),
    mode: "onTouched",
    defaultValues: {
      serviceType: isBeforeYouSign ? "before-you-sign" : "renewal-audit",
      companyName: "", email: "", country: "", reviewScope: isBeforeYouSign ? "contracts" : undefined,
      estimatedDocuments: isBeforeYouSign ? "up-to-10" : undefined, preferredPackage: isBeforeYouSign ? "starter" : defaultPackage,
      additionalDetails: isBeforeYouSign ? "Before You Sign request — $49 pre-signature commercial review for one contract. Please confirm scope and next steps.\n\n" : "", consent: false, honeypot: "",
    },
  });

  const scopeValue = useWatch({ control, name: "reviewScope" });
  const countValue = useWatch({ control, name: "estimatedDocuments" });
  const packageValue = useWatch({ control, name: "preferredPackage" });
  const consentValue = useWatch({ control, name: "consent" });
  const f = requestAudit.form.fields;

  const conflict = useMemo(() => {
    if (!countValue || !packageValue || packageValue === "custom") return null;
    const limit = packageDocumentLimits[packageValue];
    return limit !== null && estimateUpperBounds[countValue] > limit
      ? { pkg: packageValue, limit } : null;
  }, [countValue, packageValue]);

  const recommendedPackage: PackageOption | null =
    countValue === "11-25" ? "business" : countValue === "26-50" ? "complete" : null;

  const handleCountChange = (value: string) => {
    setValue("estimatedDocuments", value as DocumentEstimate, { shouldValidate: true });
    if (value === "more-than-50") setValue("preferredPackage", "custom", { shouldValidate: true });
    else if (value === "11-25") setValue("preferredPackage", "business", { shouldValidate: true });
    else if (value === "26-50") setValue("preferredPackage", "complete", { shouldValidate: true });
    else setValue("preferredPackage", "starter", { shouldValidate: true });
  };

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const response = await fetch("/api/audit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, serviceType: isBeforeYouSign ? "before-you-sign" : "renewal-audit" }),
      });
      if (response.ok) {
        const data = (await response.json().catch(() => null)) as { reference?: string; emailSent?: boolean } | null;
        const params = new URLSearchParams();
        if (data?.reference) params.set("ref", data.reference);
        if (data?.emailSent === false) params.set("email", "unavailable");
        router.push(params.size ? `/thank-you?${params.toString()}` : "/thank-you");
        return;
      }
      let message = "Something went wrong. Please try again.";
      try {
        const data = (await response.json()) as { message?: string };
        if (data?.message) message = data.message;
      } catch { /* keep default */ }
      setServerError(message);
    } catch {
      setServerError("We couldn't reach the server. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const selectedPackage = packages.find((pkg) => pkg.id === packageValue);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8" aria-label="Audit request form">
      <div className="rounded-xl border border-accent-dark/25 bg-accent-light/20 p-4">
        <p className="text-sm font-semibold text-navy">{isBeforeYouSign ? "Before You Sign — $49 per contract." : "Start with a free review of up to 2 documents."}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{isBeforeYouSign ? "Tell us about the agreement you are considering. We will confirm scope and next steps by email. No payment or document upload is required now." : "Choose a package only to indicate the wider review you may need. The first two documents are reviewed free, and no payment is taken when you submit this request."}</p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <Input id="company_website" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <fieldset className="space-y-5">
        <legend className="text-lg font-semibold text-navy">{requestAudit.form.sections.company}</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="companyName">{f.companyName.label}</Label>
            <Input id="companyName" placeholder={f.companyName.placeholder} autoComplete="organization" aria-invalid={!!errors.companyName} {...register("companyName")} />
            <FieldError id="companyName-error" message={errors.companyName?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="country">{f.country.label}</Label>
            <Input id="country" placeholder={f.country.placeholder} autoComplete="country-name" aria-invalid={!!errors.country} {...register("country")} />
            <FieldError id="country-error" message={errors.country?.message} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{f.email.label}</Label>
          <Input id="email" type="email" placeholder={f.email.placeholder} autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
      </fieldset>

      {!isBeforeYouSign && <fieldset className="space-y-2">
        <legend className="text-lg font-semibold text-navy">{requestAudit.form.sections.scope}</legend>
        <p className="text-xs text-slate-500">{f.reviewScope.reason}</p>
        <RadioCards name="reviewScope" value={scopeValue} errorId="reviewScope-error" options={reviewScopes.map((scope) => ({ value: scope, label: reviewScopeLabels[scope] }))} onChange={(value) => setValue("reviewScope", value as ReviewScope, { shouldValidate: true })} />
        <FieldError id="reviewScope-error" message={errors.reviewScope?.message} />
      </fieldset>}

      {!isBeforeYouSign && <fieldset className="space-y-2">
        <legend className="text-lg font-semibold text-navy">{requestAudit.form.sections.count}</legend>
        <p className="text-xs text-slate-500">{f.estimatedDocuments.reason}</p>
        <RadioCards name="estimatedDocuments" value={countValue} errorId="estimatedDocuments-error" options={documentEstimates.map((estimate) => ({ value: estimate, label: documentEstimateLabels[estimate], hint: documentEstimateHints[estimate] }))} onChange={handleCountChange} recommendedValue={countValue ? ({ "up-to-10": "starter", "11-25": "business", "26-50": "complete", "more-than-50": "custom" } as Record<DocumentEstimate, string>)[countValue] : undefined} />
        <FieldError id="estimatedDocuments-error" message={errors.estimatedDocuments?.message} />
      </fieldset>}

      {!isBeforeYouSign && <fieldset className="space-y-2">
        <legend className="text-lg font-semibold text-navy">{requestAudit.form.sections.package}</legend>
        <p className="text-xs text-slate-500">{f.preferredPackage.reason}</p>
        <RadioCards name="preferredPackage" value={packageValue} errorId="preferredPackage-error" options={packageOptions.map((option) => ({ value: option, label: packageLabels[option], hint: packageHints[option] }))} onChange={(value) => setValue("preferredPackage", value as PackageOption, { shouldValidate: true })} recommendedValue={recommendedPackage ?? undefined} />
        <FieldError id="preferredPackage-error" message={errors.preferredPackage?.message} />
        {conflict && <p role="alert" className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{requestAudit.form.warnings.conflict(conflict.pkg === "starter" ? "Starter" : conflict.pkg === "business" ? "Business" : "Complete", conflict.limit)}</p>}
        {countValue === "more-than-50" && <p className="rounded-lg bg-navy-50 p-3 text-sm text-navy">{requestAudit.form.suggestions.customRoute}</p>}
      </fieldset>}

      <fieldset className="space-y-2">
        <legend className="text-lg font-semibold text-navy">{isBeforeYouSign ? "Tell us about the contract" : requestAudit.form.sections.details}</legend>
        <p className="text-xs text-slate-500">{f.additionalDetails.reason}</p>
        <Textarea id="additionalDetails" rows={4} placeholder={f.additionalDetails.placeholder} aria-invalid={!!errors.additionalDetails} {...register("additionalDetails")} />
        <FieldError id="additionalDetails-error" message={errors.additionalDetails?.message} />
      </fieldset>

      {!isBeforeYouSign && <div className="rounded-xl border border-mist bg-navy-50/40 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{requestAudit.form.review.priceLabel}</p>
            <p className="mt-1 text-lg font-bold text-navy">
              {selectedPackage?.price !== null && selectedPackage?.price !== undefined ? `$${selectedPackage.price} — one-time` : requestAudit.form.review.customPrice}
            </p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent-dark">No payment today</span>
        </div>
        <p className="mt-2 text-xs text-slate-500">{requestAudit.form.review.priceNote}</p>
      </div>}
      {isBeforeYouSign && <div className="rounded-xl border border-mist bg-navy-50/40 p-4"><p className="text-sm font-semibold text-navy">Selected service: Before You Sign — $49 one-time per contract</p><p className="mt-1 text-xs text-slate-500">No payment is taken with this request. We confirm the scope and payment instructions by email.</p></div>}

      <div>
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3">
          <input id="consent" type="checkbox" checked={consentValue ?? false} onChange={(event) => setValue("consent", event.target.checked, { shouldValidate: true })} aria-invalid={!!errors.consent} className="mt-0.5 h-4 w-4 rounded border-navy-100 accent-accent-dark" />
          <span className="text-sm leading-relaxed text-slate-600">{f.consent.label}</span>
        </label>
        <FieldError id="consent-error" message={errors.consent?.message} />
      </div>

      {serverError && <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4"><CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" /><p className="text-sm leading-relaxed text-red-700">{serverError}</p></div>}

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? f.submitting : isBeforeYouSign ? "Request Before You Sign review" : "Request your free 2-document review"}
      </Button>
      <p className="text-center text-xs leading-relaxed text-slate-500">{isBeforeYouSign ? "Commercial terms review only — not legal advice. Do not share confidential documents until we confirm the file-transfer provider and instructions with you in writing." : requestAudit.form.successNote}</p>
    </form>
  );
}
