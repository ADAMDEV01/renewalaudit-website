"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, LoaderCircle } from "lucide-react";
import {
  auditRequestSchema,
  documentEstimates,
  packageOptions,
  reviewScopes,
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

/**
 * Option-card radio group used for the three choice fields.
 */
function RadioCards({
  name,
  options,
  value,
  errorId,
  onChange,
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
}) {
  return (
    <RadioGroup
      name={name}
      value={value ?? ""}
      onValueChange={onChange}
      aria-describedby={errorId}
      className="grid gap-2 sm:grid-cols-2"
    >
      {options.map((option) => (
        <label
          key={option.value}
          htmlFor={`${name}-${option.value}`}
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-lg border border-navy-100 bg-white p-3.5 transition-colors",
            "hover:border-accent-dark/50 has-[:checked]:border-accent-dark has-[:checked]:bg-accent-light/40",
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
            </span>
            {option.hint && (
              <span className="mt-0.5 block text-xs text-slate-500">
                {option.hint}
              </span>
            )}
          </span>
        </label>
      ))}
    </RadioGroup>
  );
}

export function AuditRequestForm({
  defaultPackage,
}: {
  defaultPackage?: PackageOption;
}) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(auditRequestSchema),
    defaultValues: {
      companyName: "",
      email: "",
      country: "",
      estimatedDocuments: undefined,
      preferredPackage: defaultPackage,
      reviewScope: undefined,
      additionalDetails: "",
      honeypot: "",
    },
  });

  const documentValue = useWatch({ control, name: "estimatedDocuments" });
  const packageValue = useWatch({ control, name: "preferredPackage" });
  const scopeValue = useWatch({ control, name: "reviewScope" });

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
        router.push("/thank-you");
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

  const f = requestAudit.form.fields;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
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
              aria-describedby={errors.companyName ? "companyName-error" : undefined}
              {...register("companyName")}
            />
            <FieldError id="companyName-error" message={errors.companyName?.message} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="country">{f.country.label}</Label>
            <Input
              id="country"
              placeholder={f.country.placeholder}
              autoComplete="country-name"
              aria-invalid={!!errors.country}
              aria-describedby={errors.country ? "country-error" : undefined}
              {...register("country")}
            />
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
            aria-describedby={errors.email ? "email-error" : f.email.hint ? "email-hint" : undefined}
            {...register("email")}
          />
          {f.email.hint && !errors.email && (
            <p id="email-hint" className="text-xs text-slate-500">
              {f.email.hint}
            </p>
          )}
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="text-lg font-semibold text-navy">
          {requestAudit.form.sections.scope}
        </legend>

        <div className="space-y-2">
          <Label asChild>
            <span>{f.reviewScope.label}</span>
          </Label>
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
          <FieldError id="reviewScope-error" message={errors.reviewScope?.message} />
        </div>

        <div className="space-y-2">
          <Label asChild>
            <span>{f.estimatedDocuments.label}</span>
          </Label>
          {f.estimatedDocuments.hint && (
            <p className="text-xs text-slate-500">{f.estimatedDocuments.hint}</p>
          )}
          <RadioCards
            name="estimatedDocuments"
            value={documentValue}
            errorId="estimatedDocuments-error"
            options={documentEstimates.map((estimate) => ({
              value: estimate,
              label: documentEstimateLabels[estimate],
              hint: documentEstimateHints[estimate],
            }))}
            onChange={(value) =>
              setValue("estimatedDocuments", value as DocumentEstimate, {
                shouldValidate: true,
              })
            }
          />
          <FieldError
            id="estimatedDocuments-error"
            message={errors.estimatedDocuments?.message}
          />
        </div>

        <div className="space-y-2">
          <Label asChild>
            <span>{f.preferredPackage.label}</span>
          </Label>
          {f.preferredPackage.hint && (
            <p className="text-xs text-slate-500">{f.preferredPackage.hint}</p>
          )}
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
          />
          <FieldError
            id="preferredPackage-error"
            message={errors.preferredPackage?.message}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="additionalDetails">{f.additionalDetails.label}</Label>
          {f.additionalDetails.hint && (
            <p className="text-xs text-slate-500">
              {f.additionalDetails.hint}
            </p>
          )}
          <Textarea
            id="additionalDetails"
            rows={4}
            placeholder={f.additionalDetails.placeholder}
            aria-invalid={!!errors.additionalDetails}
            aria-describedby={
              errors.additionalDetails ? "additionalDetails-error" : undefined
            }
            {...register("additionalDetails")}
          />
          <FieldError
            id="additionalDetails-error"
            message={errors.additionalDetails?.message}
          />
        </div>
      </fieldset>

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

      <div className="space-y-3">
        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={submitting}
        >
          {submitting && (
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          {submitting ? f.submitting : f.submit}
        </Button>
        <p className="text-center text-xs leading-relaxed text-slate-500">
          {requestAudit.form.successNote}
        </p>
      </div>
    </form>
  );
}
