import { z } from "zod";
import { serviceOptionsForForm } from "@/data/services";

export const entityTypes = [
  "Individual",
  "Freelancer / Professional",
  "Proprietorship",
  "Partnership / LLP",
  "Company",
  "Other",
] as const;

export const preferredContactMethods = ["Call", "WhatsApp", "Email"] as const;

export const enquiryStatuses = ["New", "Contacted", "Closed"] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

/**
 * Validates Indian mobile numbers (10 digits starting 6-9, optional +91/0 prefix)
 * as well as valid international E.164-style phone numbers (7 to 15 digits with +).
 */
export function isValidPhoneNumber(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  // Indian 10-digit mobile number with optional +91 or 91 or 0
  if (/^(?:\+?91|0)?[6-9]\d{9}$/.test(cleaned)) {
    return true;
  }
  // International format: + followed by 7 to 15 digits (not starting with 0)
  if (/^\+[1-9]\d{6,14}$/.test(cleaned)) {
    return true;
  }
  return false;
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  mobile: z
    .string()
    .trim()
    .refine(isValidPhoneNumber, {
      message:
        "Please enter a valid 10-digit Indian mobile number or international number with country code (e.g. +91 98XXXXXXXX).",
    }),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  serviceRequired: z
    .string()
    .trim()
    .refine((val) => serviceOptionsForForm.includes(val), {
      message: "Please select a service from the list.",
    }),
  entityType: z
    .enum(["", ...entityTypes])
    .optional()
    .default(""),
  requirementSummary: z
    .string()
    .trim()
    .min(15, "Please describe your requirement in at least 15 characters.")
    .max(1500, "Description must be 1500 characters or fewer."),
  preferredContactMethod: z
    .enum(["", ...preferredContactMethods])
    .optional()
    .default(""),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm that Your Tax Guide may contact you regarding this enquiry.",
    }),
  }),
  // Honeypot field — must remain empty
  website: z.string().max(0, "Invalid submission.").optional().default(""),
  // Optional Turnstile token
  turnstileToken: z.string().optional().default(""),
  sourcePage: z.string().max(200).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
