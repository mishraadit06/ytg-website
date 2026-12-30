"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import Script from "next/script";
import { CheckCircle2, AlertCircle, ShieldAlert, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { serviceOptionsForForm } from "@/data/services";
import { trackConversionEvent } from "@/lib/analytics";
import {
  enquirySchema,
  entityTypes,
  preferredContactMethods,
  type EnquiryInput,
} from "@/lib/validation";

interface EnquiryFormProps {
  defaultService?: string;
  sourcePage?: string;
  compact?: boolean;
}

export function EnquiryForm({
  defaultService = "",
  sourcePage = "",
  compact = false,
}: EnquiryFormProps) {
  const [submitState, setSubmitState] = useState<
    | { status: "idle" }
    | { status: "submitting" }
    | { status: "success"; enquiryId: string; emailWarning?: string }
    | { status: "error"; message: string }
  >({ status: "idle" });

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      serviceRequired: serviceOptionsForForm.includes(defaultService)
        ? defaultService
        : "",
      entityType: "",
      requirementSummary: "",
      preferredContactMethod: "",
      consentAccepted: undefined as unknown as true,
      website: "",
      turnstileToken: "",
      sourcePage,
    },
  });

  const onSubmit = async (values: EnquiryInput) => {
    setSubmitState({ status: "submitting" });

    try {
      let turnstileToken = values.turnstileToken || "";
      if (turnstileSiteKey && typeof window !== "undefined") {
        const turnstileInput = document.querySelector<HTMLInputElement>(
          'input[name="cf-turnstile-response"]'
        );
        if (turnstileInput?.value) {
          turnstileToken = turnstileInput.value;
          setValue("turnstileToken", turnstileToken);
        }
      }

      const response = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          turnstileToken,
          sourcePage: sourcePage || (typeof window !== "undefined" ? window.location.pathname : ""),
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        enquiryId?: string;
        emailWarning?: string;
        error?: string;
      };

      if (!response.ok || !payload.success) {
        setSubmitState({
          status: "error",
          message:
            payload.error ||
            "We could not submit your enquiry right now. Please check your details and try again.",
        });
        return;
      }

      trackConversionEvent("enquiry_form_submitted", {
        service: values.serviceRequired,
      });

      setSubmitState({
        status: "success",
        enquiryId: payload.enquiryId || "Recorded",
        emailWarning: payload.emailWarning,
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your enquiry. Please check your connection and try again.",
      });
    }
  };

  if (submitState.status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#159447]/30 bg-[#f2fbf5] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#159447]" />
          <div>
            <h3 className="text-lg font-bold text-[#082F66]">
              Thank you — your enquiry has been submitted
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Reference ID: <span className="font-semibold">{submitState.enquiryId}</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              What happens next: our team will review your requirement and reach out
              via your preferred contact method to discuss scope and share a secure
              document checklist if needed.
            </p>
            {submitState.emailWarning && (
              <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
                Note: Your enquiry was saved, though automated email notification
                reported: {submitState.emailWarning}
              </p>
            )}
            <button
              type="button"
              onClick={() => setSubmitState({ status: "idle" })}
              className="mt-4 rounded-lg border border-[#082F66] px-4 py-2 text-sm font-semibold text-[#082F66] transition-colors hover:bg-[#082F66] hover:text-white"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm sm:p-8"
    >
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      )}

      {/* Security reminder */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#dce4f0] bg-[#f6f8fb] p-3.5 text-xs leading-relaxed text-slate-700">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#082F66]" />
        <span>
          <strong>Privacy reminder:</strong> Do not include PAN, Aadhaar, bank
          account numbers, passwords, OTPs, or tax return files in this form. We
          arrange secure document sharing after initial contact.
        </span>
      </div>

      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-[#082F66]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Rajesh Sharma"
            {...register("fullName")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#159447] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-semibold text-[#082F66]"
          >
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="mobile"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. +91 98XXXXXXXX"
            {...register("mobile")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#159447] focus:outline-none"
          />
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>
          )}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-[#082F66]"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#159447] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-sm font-semibold text-[#082F66]"
          >
            Service Required <span className="text-red-600">*</span>
          </label>
          <select
            id="serviceRequired"
            {...register("serviceRequired")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#159447] focus:outline-none"
          >
            <option value="">Select a service...</option>
            {serviceOptionsForForm.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p className="mt-1 text-xs text-red-600">
              {errors.serviceRequired.message}
            </p>
          )}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor="entityType"
            className="block text-sm font-semibold text-[#082F66]"
          >
            Entity / Taxpayer Type <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <select
            id="entityType"
            {...register("entityType")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#159447] focus:outline-none"
          >
            <option value="">Select entity type...</option>
            {entityTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="preferredContactMethod"
            className="block text-sm font-semibold text-[#082F66]"
          >
            Preferred Contact Method <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <select
            id="preferredContactMethod"
            {...register("preferredContactMethod")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#159447] focus:outline-none"
          >
            <option value="">No preference</option>
            {preferredContactMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="requirementSummary"
          className="block text-sm font-semibold text-[#082F66]"
        >
          Brief Description of Requirement <span className="text-red-600">*</span>
        </label>
        <textarea
          id="requirementSummary"
          rows={compact ? 3 : 4}
          maxLength={1500}
          placeholder="Briefly describe what assistance you are looking for (e.g., salaried ITR filing, new GST registration for a proprietorship, monthly bookkeeping)..."
          {...register("requirementSummary")}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#159447] focus:outline-none"
        />
        {errors.requirementSummary && (
          <p className="mt-1 text-xs text-red-600">
            {errors.requirementSummary.message}
          </p>
        )}
      </div>

      {turnstileSiteKey && (
        <div
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-theme="light"
        />
      )}

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
          <input
            type="checkbox"
            {...register("consentAccepted")}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#159447] focus:ring-[#159447]"
          />
          <span>
            I agree that Your Tax Guide may contact me regarding this enquiry, and I
            have read the{" "}
            <Link
              href="/privacy-policy/"
              className="font-semibold text-[#082F66] underline hover:text-[#159447]"
            >
              Privacy Policy
            </Link>
            . <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.consentAccepted && (
          <p className="mt-1 text-xs text-red-600">
            {errors.consentAccepted.message}
          </p>
        )}
      </div>

      {submitState.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitState.message}</span>
        </div>
      )}

      <div className="space-y-2">
        <p className="text-xs leading-relaxed text-slate-600">
          By submitting this form, you acknowledge that your information will be
          handled in accordance with our{" "}
          <Link
            href="/privacy-policy/"
            className="font-semibold text-[#082F66] underline hover:text-[#159447]"
          >
            Privacy Policy
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#159447] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#107638] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            "Submit Enquiry"
          )}
        </button>
      </div>
    </form>
  );
}
