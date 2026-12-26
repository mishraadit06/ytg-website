export interface BlogArticle {
  slug: string;
  title: string;
  category: "Income Tax" | "GST" | "Business Compliance" | "Registrations";
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  readingTime: string;
  relatedServiceSlug: string;
  officialSources: { label: string; url: string }[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs?: { question: string; answer: string }[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "documents-checklist-for-income-tax-return-filing",
    title: "What Documents to Keep Ready Before Filing Your Income Tax Return",
    category: "Income Tax",
    excerpt:
      "A practical checklist of income statements, bank records, and tax summaries to organise before preparing your ITR.",
    publishedAt: "2026-10-15",
    updatedAt: "2026-12-10",
    author: "Your Tax Guide Editorial Team",
    readingTime: "4 min read",
    relatedServiceSlug: "income-tax-return-filing",
    officialSources: [
      { label: "Income Tax Department Portal", url: "https://www.incometax.gov.in/" },
    ],
    sections: [
      {
        heading: "Why Organising Records Early Matters",
        paragraphs: [
          "Most ITR filing delays and post-filing notices happen because figures in a taxpayer's records do not match what is reported in Form 26AS, AIS (Annual Information Statement), or TIS (Taxpayer Information Summary).",
          "Gathering your statements before starting preparation helps ensure every income source and tax credit is accounted for accurately.",
        ],
      },
      {
        heading: "Core Records for Salaried & Individual Taxpayers",
        paragraphs: [
          "Depending on your sources of income, keep the following documents ready for review:",
        ],
        bullets: [
          "Form 16 issued by your employer(s) for the relevant financial year",
          "Interest certificates or passbook summaries from savings accounts and fixed deposits",
          "Form 26AS, AIS, and TIS downloaded from the Income Tax e-filing portal",
          "Capital gains statements from brokers or mutual fund platforms, if applicable",
          "Deduction proofs if opting for a regime where specific deductions apply",
        ],
      },
      {
        heading: "Additional Records for Freelancers & Proprietors",
        paragraphs: [
          "If you earn professional or business income, maintaining a clean summary of gross receipts, business expenses, and bank statements makes return preparation much smoother.",
          "Always verify applicable tax slabs, regimes, and due dates against official Income Tax Department notifications for the relevant assessment year.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I share my PAN or bank statements on a public contact form?",
        answer:
          "No. Never upload PAN, Aadhaar, bank statements, or passwords on a public enquiry form. Share sensitive documents only through a confirmed, secure channel after initial consultation.",
      },
    ],
  },
  {
    slug: "understanding-gst-registration-and-monthly-compliance",
    title: "GST Registration & Ongoing Compliance: What New Businesses Should Know",
    category: "GST",
    excerpt:
      "An overview of when businesses evaluate GST registration and the ongoing return-filing discipline required once registered.",
    publishedAt: "2026-10-28",
    updatedAt: "2026-12-12",
    author: "Your Tax Guide Editorial Team",
    readingTime: "5 min read",
    relatedServiceSlug: "gst-registration",
    officialSources: [
      { label: "Goods and Services Tax (GST) Portal", url: "https://www.gst.gov.in/" },
    ],
    sections: [
      {
        heading: "Evaluating Whether Your Business Needs GST Registration",
        paragraphs: [
          "GST applicability depends on multiple factors under current GST law, including aggregate annual turnover, whether you supply goods or services, inter-state sales, and e-commerce operator rules.",
          "Because statutory thresholds and exemptions are subject to GST Council notifications, it is important to check current rules before applying or assuming exemption.",
        ],
      },
      {
        heading: "Compliance Begins Immediately After GSTIN Allotment",
        paragraphs: [
          "A common misconception is that GST returns are only needed when sales occur. Once registered, periodic returns must generally be filed for every tax period—even if the return is Nil.",
        ],
        bullets: [
          "Issue GST-compliant tax invoices with accurate HSN/SAC codes",
          "Track outward supplies (GSTR-1) and summary tax liability/ITC (GSTR-3B)",
          "Reconcile vendor invoices against GSTR-2B before claiming Input Tax Credit",
          "Maintain organised purchase and sales registers for audit readiness",
        ],
      },
    ],
  },
  {
    slug: "how-bookkeeping-prevents-gst-and-tds-mismatches",
    title: "How Clean Monthly Bookkeeping Prevents GST, TDS, and Year-End Surprises",
    category: "Business Compliance",
    excerpt:
      "Why reconciling bank statements, vendor bills, and tax ledgers every month saves time and reduces compliance errors.",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-15",
    author: "Your Tax Guide Editorial Team",
    readingTime: "4 min read",
    relatedServiceSlug: "accounting-services",
    officialSources: [
      { label: "Ministry of Corporate Affairs", url: "https://www.mca.gov.in/" },
      { label: "GST Portal", url: "https://www.gst.gov.in/" },
    ],
    sections: [
      {
        heading: "The Cost of Year-End Catch-Up Accounting",
        paragraphs: [
          "Many small businesses wait until the end of the financial year to organise bills and bank entries. By then, missing vendor invoices, unrecorded cash expenses, or unclaimed GST credits are much harder to trace.",
        ],
      },
      {
        heading: "Key Monthly Habits for Small Businesses",
        paragraphs: [
          "A simple monthly review routine keeps your books aligned with statutory filings:",
        ],
        bullets: [
          "Reconcile business bank accounts against recorded receipts and payments",
          "Match vendor bills with GSTR-2B before finalising monthly GST returns",
          "Verify TDS deductions on applicable contractor, rent, and professional payments",
          "Separate personal and business transactions cleanly",
        ],
      },
    ],
  },
  {
    slug: "fssai-trademark-msme-checklist-for-new-indian-businesses",
    title: "MSME, FSSAI, and Trademark: Common Early-Stage Registrations Explained",
    category: "Registrations",
    excerpt:
      "How founders and small business owners in India evaluate Udyam registration, food licensing, and brand protection.",
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-18",
    author: "Your Tax Guide Editorial Team",
    readingTime: "5 min read",
    relatedServiceSlug: "msme-udyam-registration",
    officialSources: [
      { label: "Udyam Registration Portal", url: "https://udyamregistration.gov.in/" },
      { label: "FSSAI FoSCoS Portal", url: "https://foscos.fssai.gov.in/" },
      { label: "IP India (Trademarks)", url: "https://ipindia.gov.in/" },
    ],
    sections: [
      {
        heading: "Choosing Only the Registrations Your Business Actually Needs",
        paragraphs: [
          "Not every new venture needs every licence on day one. Identifying which registrations apply to your specific industry prevents unnecessary paperwork and fees.",
        ],
        bullets: [
          "MSME / Udyam Registration: For eligible micro, small, and medium manufacturing or service enterprises",
          "FSSAI Registration or Licence: Mandatory for businesses handling, manufacturing, storing, or selling food products",
          "Trademark Registration: Optional but valuable for protecting your brand name, logo, or tagline in relevant classes",
        ],
      },
      {
        heading: "Verify Official Criteria Before Applying",
        paragraphs: [
          "Eligibility criteria, classification thresholds, and government fee structures are set by the respective ministries and statutory authorities. Always verify current rules on official portals or consult a qualified advisor.",
        ],
      },
    ],
  },
];

export const blogCategories = [
  "All",
  "Income Tax",
  "GST",
  "Business Compliance",
  "Registrations",
] as const;

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}
