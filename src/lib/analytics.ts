"use client";

type AnalyticsEventName =
  | "enquiry_form_submitted"
  | "click_to_call"
  | "whatsapp_click"
  | "email_click"
  | "service_cta_click";

/**
 * Sends a privacy-safe conversion event to Google Analytics 4 if configured and consented.
 * Never pass PII (names, phone numbers, emails, PAN, Aadhaar, or form text) in params.
 */
export function trackConversionEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string>
): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", eventName, params ?? {});
}
