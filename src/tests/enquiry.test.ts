import { describe, expect, it } from "vitest";
import { checkRateLimit } from "../lib/rate-limit";
import { enquirySchema, isValidPhoneNumber } from "../lib/validation";

describe("isValidPhoneNumber", () => {
  it("accepts valid Indian mobile numbers", () => {
    expect(isValidPhoneNumber("9876543210")).toBe(true);
    expect(isValidPhoneNumber("+91 98765 43210")).toBe(true);
    expect(isValidPhoneNumber("09876543210")).toBe(true);
  });

  it("accepts valid international E.164 numbers", () => {
    expect(isValidPhoneNumber("+14155552671")).toBe(true);
    expect(isValidPhoneNumber("+44 7911 123456")).toBe(true);
  });

  it("rejects invalid or too-short numbers", () => {
    expect(isValidPhoneNumber("12345")).toBe(false);
    expect(isValidPhoneNumber("1234567890")).toBe(false);
    expect(isValidPhoneNumber("abcdefghij")).toBe(false);
  });
});

describe("enquirySchema", () => {
  const validPayload = {
    fullName: "Aarav Verma",
    mobile: "+91 9876543210",
    email: "aarav@example.com",
    serviceRequired: "Income Tax Return Filing",
    entityType: "Individual",
    requirementSummary: "Need assistance filing ITR for FY 2025-26 with Form 16.",
    preferredContactMethod: "Email",
    consentAccepted: true,
    website: "",
  };

  it("validates a complete, valid enquiry payload", () => {
    const result = enquirySchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rejects when consent is not accepted", () => {
    const result = enquirySchema.safeParse({
      ...validPayload,
      consentAccepted: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects when honeypot field is filled", () => {
    const result = enquirySchema.safeParse({
      ...validPayload,
      website: "https://spam.example.com",
    });
    expect(result.success).toBe(false);
  });

  it("rejects unrecognised service values", () => {
    const result = enquirySchema.safeParse({
      ...validPayload,
      serviceRequired: "Unknown Service",
    });
    expect(result.success).toBe(false);
  });
});

describe("checkRateLimit", () => {
  it("allows up to maxRequests and blocks subsequent requests in the window", () => {
    const key = `test-ip-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(false);
  });
});
