export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  group: string;
  iconName:
    | "FileText"
    | "Receipt"
    | "FileCheck2"
    | "Percent"
    | "Building2"
    | "Utensils"
    | "BadgeCheck"
    | "Briefcase"
    | "Calculator";
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroLead: string;
  whoIsItFor: string[];
  scopeOfSupport: string[];
  documentsChecklist: string[];
  processNote: string;
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "income-tax-return-filing",
    title: "Income Tax Return (ITR) Filing",
    shortTitle: "Income Tax Return Filing",
    group: "Income Tax",
    iconName: "FileText",
    summary:
      "Guided ITR preparation, income reconciliation, and tax-related assistance for salaried individuals, freelancers, and businesses.",
    seoTitle: "Income Tax Return (ITR) Filing Services Online Across India | Your Tax Guide",
    seoDescription:
      "Private consultancy for Income Tax Return (ITR) filing across India. Structured online support for salaried individuals, freelancers, and business taxpayers.",
    keywords: [
      "ITR filing services",
      "online income tax return filing India",
      "ITR assistance for salaried individuals",
      "online tax consultant India",
    ],
    heroLead:
      "Accurate, well-documented Income Tax Return preparation and filing assistance tailored to your income sources, deductions, and reporting requirements.",
    whoIsItFor: [
      "Salaried employees with Form 16, interest income, or multiple employers",
      "Freelancers, consultants, and independent professionals",
      "Sole proprietors, partnership firms, and small business owners",
      "Individuals with capital gains, rental income, or AIS/TIS reconciliation needs",
    ],
    scopeOfSupport: [
      "Review of income details, Form 26AS, AIS, and TIS statements",
      "Selection of the appropriate ITR form based on taxpayer profile",
      "Computation of taxable income and applicable deductions as per current law",
      "Preparation, verification walkthrough, and acknowledgement record-keeping",
      "Guidance on responding to routine income tax notices or discrepancies",
    ],
    documentsChecklist: [
      "PAN and Aadhaar details (shared securely only after initial consultation)",
      "Form 16 / Form 16A or salary slips",
      "Bank interest certificates and investment/deduction proofs",
      "Business income & expense summary (for freelancers/proprietors)",
      "Capital gains statements or rental income records, if applicable",
    ],
    processNote:
      "Do not upload PAN, Aadhaar, or bank statements on the public enquiry form. Our team will share a secure document checklist after discussing your requirement.",
    faqs: [
      {
        question: "Which ITR form applies to my income?",
        answer:
          "The applicable ITR form depends on your residential status, income sources (salary, business/profession, capital gains, house property), and entity type. We review your income profile before preparing the return.",
      },
      {
        question: "Do you assist clients across all states in India?",
        answer:
          "Yes. We provide online ITR filing and tax compliance assistance to clients across India (Pan-India), with our firm registered in Agra, Uttar Pradesh.",
      },
      {
        question: "What if my AIS or Form 26AS shows a mismatch?",
        answer:
          "We help reconcile your Form 16, bank statements, and Form 26AS/AIS figures so discrepancies are identified before filing.",
      },
    ],
    relatedSlugs: ["tds-return-filing", "accounting-services", "gst-services"],
  },
  {
    slug: "gst-services",
    title: "GST Registration & Return Filing",
    shortTitle: "GST Registration & Return Filing",
    group: "GST",
    iconName: "FileCheck2",
    summary:
      "End-to-end GST registration, monthly or quarterly return filing, GSTR-2B reconciliation, and ongoing GST compliance support.",
    seoTitle: "GST Registration & Return Filing Services Across India | Your Tax Guide",
    seoDescription:
      "Practical GST registration, GSTR-1/GSTR-3B return filing, input tax credit reconciliation, and ongoing GST compliance support across India.",
    keywords: [
      "GST registration",
      "GST return filing",
      "GST compliance",
      "online GST services India",
      "GSTR filing assistance",
    ],
    heroLead:
      "Complete GST lifecycle support — from evaluating applicability and obtaining your GSTIN to managing recurring returns and input tax credit reconciliation.",
    whoIsItFor: [
      "New businesses, startups, and e-commerce sellers requiring GST registration",
      "Regular GST-registered businesses filing GSTR-1 and GSTR-3B",
      "Composition scheme taxpayers filing periodic statements",
      "Businesses needing help resolving GSTR-2B input tax credit mismatches or GST amendments",
    ],
    scopeOfSupport: [
      "Assessment of GST registration requirement and document readiness",
      "Preparation and submission of GST registration applications and portal query replies",
      "Review of sales and purchase registers for accurate HSN/SAC and tax classification",
      "Reconciliation of purchase invoices with GSTR-2B statements before claiming ITC",
      "Preparation and filing support for monthly/quarterly GST returns and Nil returns",
      "Guidance on GST amendments, cancellation, or routine department notices",
    ],
    documentsChecklist: [
      "Identity, address proof, and business constitution proof (for new registration)",
      "Principal place of business proof (electricity bill, rent agreement, NOC)",
      "Monthly or quarterly sales invoices, credit/debit notes, and purchase bills",
      "Bank account details and portal access (shared securely post-engagement)",
    ],
    processNote:
      "GST registration approvals and statutory due dates are governed by GST portal rules and notifications. We verify current schedules before each filing cycle.",
    faqs: [
      {
        question: "Is GST registration mandatory for every small business?",
        answer:
          "Not always. Applicability depends on aggregate turnover, nature of supply (goods vs. services), inter-state transactions, and e-commerce rules under current GST law.",
      },
      {
        question: "Do I need to file GST returns if there were no sales?",
        answer:
          "Yes. Once GSTIN is allotted, periodic Nil returns must generally be filed for every tax period even if there are no outward or inward supplies.",
      },
      {
        question: "Can you help reconcile vendor invoices with GSTR-2B?",
        answer:
          "Yes. We review purchase records against GSTR-2B to flag missing vendor filings or mismatches before return submission.",
      },
    ],
    relatedSlugs: ["accounting-services", "tds-return-filing", "msme-udyam-registration"],
  },
  {
    slug: "tds-return-filing",
    title: "TDS Return Filing & Compliance",
    shortTitle: "TDS Return Filing",
    group: "TDS",
    iconName: "Percent",
    summary:
      "TDS calculation review, challan verification, quarterly TDS return filing, and Form 16/16A compliance support.",
    seoTitle: "TDS Return Filing & Compliance Support | Your Tax Guide",
    seoDescription:
      "Dedicated TDS return filing and compliance assistance for businesses and deductors across India.",
    keywords: [
      "TDS return filing",
      "TDS compliance support",
      "Form 24Q 26Q filing assistance",
      "online TDS consultant India",
    ],
    heroLead:
      "Accurate quarterly TDS return preparation and deductee reconciliation so your business meets deduction and reporting obligations cleanly.",
    whoIsItFor: [
      "Employers deducting TDS on salaries (Form 24Q)",
      "Businesses deducting TDS on professional fees, rent, or contractor payments (Form 26Q)",
      "Property buyers or entities with specific TDS reporting obligations",
      "Deductors needing corrections for past TDS defaults or PAN mismatches",
    ],
    scopeOfSupport: [
      "Verification of TAN, deductee PANs, and applicable TDS sections",
      "Challan-to-deductee mapping and return preparation (24Q, 26Q, etc.)",
      "Support with FVU validation and quarterly return submission",
      "Assistance with downloading Form 16 / Form 16A certificates from TRACES",
      "Correction statements for challan or PAN mismatches",
    ],
    documentsChecklist: [
      "TAN details and TRACES login access (shared securely post-engagement)",
      "Deduction summary with party names, PANs, section codes, and amounts",
      "TDS payment challans (BSR code, date, challan serial number)",
    ],
    processNote:
      "TDS rates and thresholds depend on the nature of payment and prevailing Income Tax provisions. We confirm applicable sections prior to filing.",
    faqs: [
      {
        question: "What happens if a deductee's PAN is invalid or missing?",
        answer:
          "Higher TDS deduction rules or defaults may apply under Income Tax provisions. We verify PAN details before preparing the quarterly statement.",
      },
      {
        question: "Can you help fix errors in an already filed TDS return?",
        answer:
          "Yes, we assist with preparing and submitting TDS correction statements through TRACES where permitted.",
      },
    ],
    relatedSlugs: ["income-tax-return-filing", "accounting-services", "gst-services"],
  },
  {
    slug: "accounting-services",
    title: "Bookkeeping & Accounting Services",
    shortTitle: "Accounting Services",
    group: "Accounting",
    iconName: "Calculator",
    summary:
      "Day-to-day bookkeeping, ledger reconciliation, financial statement preparation, and accounting support for small businesses.",
    seoTitle: "Bookkeeping & Accounting Services for Small Businesses | Your Tax Guide",
    seoDescription:
      "Reliable bookkeeping, bank reconciliation, and accounting support for small businesses, freelancers, and startups across India.",
    keywords: [
      "bookkeeping and accounting services for small businesses",
      "online accounting services India",
      "small business bookkeeping India",
      "ledger reconciliation support",
    ],
    heroLead:
      "Clean, structured books of accounts that keep your cash flow visible and make GST, TDS, and income tax filings straightforward.",
    whoIsItFor: [
      "Small businesses, traders, and service agencies",
      "Startups and growing enterprises needing regular monthly bookkeeping",
      "Proprietors and professionals preparing year-end financial statements",
    ],
    scopeOfSupport: [
      "Recording sales, purchases, expenses, and bank transactions",
      "Bank, cash, and party ledger reconciliation",
      "Preparation of trial balance, profit & loss summary, and balance sheet",
      "Alignment of accounting records with GST and TDS filings",
    ],
    documentsChecklist: [
      "Bank statements and digital payment summaries",
      "Sales invoices, purchase bills, and expense vouchers",
      "Prior-period closing balances or existing accounting data",
    ],
    processNote:
      "Engagement frequency (monthly, quarterly, or annual) is agreed based on your transaction volume and reporting needs.",
    faqs: [
      {
        question: "How does regular bookkeeping help with tax compliance?",
        answer:
          "Up-to-date books ensure accurate GST input credit tracking, timely TDS reconciliation, and smoother annual ITR preparation.",
      },
    ],
    relatedSlugs: ["gst-services", "tds-return-filing", "income-tax-return-filing"],
  },
  {
    slug: "fssai-services",
    title: "FSSAI Registration & Licensing Services",
    shortTitle: "FSSAI Services",
    group: "FSSAI",
    iconName: "Utensils",
    summary:
      "Assistance with FSSAI Basic Registration, State/Central Licence applications, renewals, and food-business compliance.",
    seoTitle: "FSSAI Registration & Licensing Assistance | Your Tax Guide",
    seoDescription:
      "Guided FSSAI registration, licensing, and renewal assistance for food businesses, restaurants, cloud kitchens, and traders across India.",
    keywords: [
      "FSSAI registration",
      "FSSAI licence assistance",
      "food licence consultant India",
      "FSSAI renewal support",
    ],
    heroLead:
      "Practical guidance to determine the right FSSAI category (Basic, State, or Central) and prepare an accurate application for your food business.",
    whoIsItFor: [
      "Restaurants, cafes, bakeries, sweet shops, and cloud kitchens",
      "Food manufacturers, processors, packers, and wholesalers",
      "Grocery retailers, distributors, and online food sellers",
    ],
    scopeOfSupport: [
      "Assessment of Basic Registration vs. State or Central Licence eligibility",
      "Preparation of FoSCoS application and required supporting declarations",
      "Support for FSSAI licence renewal, modification, or query resolution",
      "Guidance on keeping business and premises documentation aligned",
    ],
    documentsChecklist: [
      "Identity and address proof of the food business operator / authorised signatory",
      "Business premises proof (rent agreement, utility bill, NOC)",
      "List of food categories/products handled and business constitution proof",
    ],
    processNote:
      "Government/statutory FSSAI portal fees are separate from professional consultancy charges and depend on the licence category and validity period selected.",
    faqs: [
      {
        question: "How do I know if I need Basic Registration or a State Licence?",
        answer:
          "Eligibility depends on annual turnover, business activity (manufacturing, trading, catering), and capacity under FSSAI rules. We review your business model before applying.",
      },
    ],
    relatedSlugs: ["gst-services", "msme-udyam-registration", "trademark-registration"],
  },
  {
    slug: "trademark-registration",
    title: "Trademark Search & Registration Assistance",
    shortTitle: "Trademark Registration",
    group: "Trademark",
    iconName: "BadgeCheck",
    summary:
      "Preliminary trademark search, class selection guidance, application filing support, and status follow-up for brand protection.",
    seoTitle: "Trademark Registration Assistance in India | Your Tax Guide",
    seoDescription:
      "Private consultancy for trademark search, class selection, and registration application assistance in India.",
    keywords: [
      "trademark registration assistance in India",
      "trademark search India",
      "brand name registration support",
      "trademark consultant India",
    ],
    heroLead:
      "Structured support for checking brand availability, identifying the right Nice classification, and filing your trademark application.",
    whoIsItFor: [
      "Startups and D2C brands protecting their business name or logo",
      "Manufacturers, traders, and service providers building brand identity",
      "MSMEs seeking appropriate classification and application documentation",
    ],
    scopeOfSupport: [
      "Preliminary public trademark database search for similar marks",
      "Guidance on selecting relevant goods/services classes",
      "Preparation and filing assistance for trademark applications",
      "Tracking application status and coordinating responses to routine queries",
    ],
    documentsChecklist: [
      "Applicant details (individual, MSME, partnership, or company)",
      "Brand name wordmark and/or high-resolution logo image",
      "Description of goods/services and date of first use (if already in use)",
      "MSME/Udyam certificate, if applicable for statutory fee eligibility",
    ],
    processNote:
      "Trademark examination, publication, and registration are governed by the Trade Marks Registry. Statutory government fees are distinct from consultancy fees.",
    faqs: [
      {
        question: "Why is a trademark search important before filing?",
        answer:
          "A preliminary search helps identify identical or confusingly similar existing marks in your class, reducing the risk of avoidable objections.",
      },
    ],
    relatedSlugs: ["msme-udyam-registration", "fssai-services", "gst-services"],
  },
  {
    slug: "msme-udyam-registration",
    title: "MSME / Udyam Registration Assistance",
    shortTitle: "MSME / Udyam Registration",
    group: "MSME",
    iconName: "Briefcase",
    summary:
      "Guided MSME / Udyam registration, NIC code selection, and certificate update assistance for micro, small, and medium enterprises.",
    seoTitle: "MSME / Udyam Registration Assistance | Your Tax Guide",
    seoDescription:
      "Clear, guided MSME and Udyam registration assistance for small businesses, manufacturers, and service enterprises across India.",
    keywords: [
      "MSME registration assistance",
      "Udyam registration support",
      "MSME consultant India",
      "Udyam certificate update",
    ],
    heroLead:
      "Simple, accurate assistance with classifying your business activity, selecting NIC codes, and completing your Udyam registration or update.",
    whoIsItFor: [
      "Micro, small, and medium manufacturing or service enterprises",
      "Proprietors, startups, and freelancers seeking formal MSME recognition",
      "Existing enterprises needing updates to investment, turnover, or activity details",
    ],
    scopeOfSupport: [
      "Guidance on enterprise classification criteria and NIC activity codes",
      "Verification of PAN, GST, and Aadhaar-linked details required for filing",
      "Assisted preparation and submission on the official Udyam portal",
      "Support with updating existing Udyam records when business details change",
    ],
    documentsChecklist: [
      "PAN and Aadhaar details of the proprietor / authorised signatory",
      "Business name, bank account details, and commencement date",
      "Nature of business activities and GSTIN (where applicable)",
    ],
    processNote:
      "Your Tax Guide is a private consultancy providing assisted preparation and guidance; Udyam certificates are issued by the official government portal.",
    faqs: [
      {
        question: "Can a service-based business or freelancer apply for Udyam?",
        answer:
          "Eligible micro and small service enterprises meeting current statutory criteria can apply under appropriate service NIC codes.",
      },
    ],
    relatedSlugs: ["gst-services", "trademark-registration", "accounting-services"],
  },
];

export const serviceOptionsForForm = [
  ...servicesData.map((s) => s.shortTitle),
  "Other",
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
