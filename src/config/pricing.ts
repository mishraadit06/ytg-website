import type { ServiceItem } from "@/data/services";

export type ServiceCategory =
  | "Income Tax Services"
  | "GST Services"
  | "TDS Services"
  | "Business Registration and Compliance"
  | "Accounting Services";

export interface ServicePricingItem {
  id: string;
  title: string;
  category: ServiceCategory;
  serviceSlug: string;
  iconName: ServiceItem["iconName"];
  priceLabel: string;
  summary: string;
  enquiryServiceName: string;
}

export const PRICING_DISCLAIMER =
  "All prices mentioned are starting prices. Final professional fees may vary depending on the nature, scope and complexity of the service. Government and statutory fees are additional wherever specified.";

export const serviceCategoriesOrder: ServiceCategory[] = [
  "Income Tax Services",
  "GST Services",
  "TDS Services",
  "Business Registration and Compliance",
  "Accounting Services",
];

export const servicePricingList: ServicePricingItem[] = [
  {
    id: "income-tax-return-filing",
    title: "Income Tax Return Filing",
    category: "Income Tax Services",
    serviceSlug: "income-tax-return-filing",
    iconName: "FileText",
    priceLabel: "Starting from ₹999",
    summary:
      "Online ITR filing, Form 26AS & AIS reconciliation, and guided Income Tax Return preparation across India.",
    enquiryServiceName: "Income Tax Return Filing",
  },
  {
    id: "gst-registration",
    title: "GST Registration",
    category: "GST Services",
    serviceSlug: "gst-services",
    iconName: "Receipt",
    priceLabel: "Starting from ₹999",
    summary:
      "GST applicability review, document checklist verification, and online GSTIN registration application support.",
    enquiryServiceName: "GST Services",
  },
  {
    id: "gst-return-filing",
    title: "GST Return Filing",
    category: "GST Services",
    serviceSlug: "gst-services",
    iconName: "FileCheck2",
    priceLabel: "Starting from ₹499/month",
    summary:
      "Monthly or quarterly GSTR-1 and GSTR-3B return filing, GSTR-2B reconciliation, and ongoing GST compliance.",
    enquiryServiceName: "GST Services",
  },
  {
    id: "tds-return-filing",
    title: "TDS Return Filing and Compliance",
    category: "TDS Services",
    serviceSlug: "tds-return-filing",
    iconName: "Percent",
    priceLabel: "Starting from ₹999",
    summary:
      "Quarterly TDS return preparation (Form 24Q/26Q), challan verification, and Form 16/16A compliance support.",
    enquiryServiceName: "TDS Return Filing",
  },
  {
    id: "fssai-services",
    title: "FSSAI Registration and Licensing Assistance",
    category: "Business Registration and Compliance",
    serviceSlug: "fssai-services",
    iconName: "Utensils",
    priceLabel: "Starting from ₹999 + Government Fee",
    summary:
      "FSSAI Basic Registration, State/Central food licence applications, renewals, and compliance guidance.",
    enquiryServiceName: "FSSAI Registration",
  },
  {
    id: "trademark-registration",
    title: "Trademark Registration Assistance",
    category: "Business Registration and Compliance",
    serviceSlug: "trademark-registration",
    iconName: "BadgeCheck",
    priceLabel: "Starting from ₹1,999 + Government Fee",
    summary:
      "Preliminary trademark search, class selection guidance, and online trademark application filing in India.",
    enquiryServiceName: "Trademark Registration",
  },
  {
    id: "msme-udyam-registration",
    title: "MSME / Udyam Registration",
    category: "Business Registration and Compliance",
    serviceSlug: "msme-udyam-registration",
    iconName: "Briefcase",
    priceLabel: "Starting from ₹999",
    summary:
      "Guided MSME / Udyam registration, NIC code selection, and certificate update assistance across India.",
    enquiryServiceName: "MSME Registration",
  },
  {
    id: "accounting-services",
    title: "Accounting and Bookkeeping Services",
    category: "Accounting Services",
    serviceSlug: "accounting-services",
    iconName: "Calculator",
    priceLabel: "Starting from ₹999",
    summary:
      "Online bookkeeping, bank and ledger reconciliation, and financial statement support for small businesses.",
    enquiryServiceName: "Accounting Services",
  },
];

export const homepagePricingList: ServicePricingItem[] = [
  servicePricingList[0],
  {
    id: "gst-services-home",
    title: "GST Services (Registration & Return Filing)",
    category: "GST Services",
    serviceSlug: "gst-services",
    iconName: "FileCheck2",
    priceLabel: "Starting from ₹499",
    summary:
      "End-to-end GST registration online, GSTR-1 & GSTR-3B return filing, GSTR-2B reconciliation, and ongoing GST compliance.",
    enquiryServiceName: "GST Services",
  },
  ...servicePricingList.slice(3),
];

export function getPricingForServiceSlug(slug: string): ServicePricingItem[] {
  return servicePricingList.filter((item) => item.serviceSlug === slug);
}
