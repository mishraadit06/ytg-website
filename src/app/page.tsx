import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Lock,
  MessageSquareText,
  ShieldCheck,
  Users,
} from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  homepagePricingList,
  PRICING_DISCLAIMER,
} from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { blogArticles } from "@/data/blog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Income Tax, GST & Business Compliance Services | Your Tax Guide",
  description:
    "Your Tax Guide provides online ITR filing, GST registration, GST return filing, TDS, FSSAI, trademark, MSME and accounting services across India.",
  path: "/",
});

const whoWeHelp = [
  {
    title: "Individuals & Salaried Taxpayers",
    description:
      "Clear ITR preparation, Form 26AS/AIS reconciliation, and guidance on deductions and tax notices.",
  },
  {
    title: "Freelancers & Professionals",
    description:
      "Structured income & expense tracking, ITR filing, GST evaluation, and quarterly compliance support.",
  },
  {
    title: "Startups",
    description:
      "Practical support for GST registration, MSME/Udyam, trademark applications, and early-stage accounting.",
  },
  {
    title: "Small Businesses",
    description:
      "Bookkeeping, monthly or quarterly GST returns, TDS filings, and FSSAI licensing assistance.",
  },
  {
    title: "Established Businesses",
    description:
      "Coordinated recurring tax compliance, ledger reconciliation, and documentation readiness.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Submit Enquiry",
    description:
      "Share your basic contact details and a brief summary of what you need — without uploading sensitive IDs.",
  },
  {
    step: "02",
    title: "Discuss Requirement",
    description:
      "We review your enquiry, clarify the scope of work, and confirm applicable checklists and engagement terms.",
  },
  {
    step: "03",
    title: "Share Documents Securely",
    description:
      "Once engaged, share required records through an agreed, secure document-sharing channel.",
  },
  {
    step: "04",
    title: "Receive Filing & Service Support",
    description:
      "We prepare your filings, registrations, or accounts carefully and walk you through acknowledgements.",
  },
  {
    step: "05",
    title: "Follow-Up & Reminders",
    description:
      "Where recurring compliance support is opted, we help keep upcoming filing cycles organised.",
  },
];

const whyChooseUs = [
  {
    icon: MessageSquareText,
    title: "Clear, Jargon-Free Communication",
    description:
      "We explain requirements, checklists, and next steps in plain language so you always know where things stand.",
  },
  {
    icon: ClipboardCheck,
    title: "Comprehensive Compliance Range",
    description:
      "Income Tax, GST, TDS, accounting, and business registrations coordinated under one roof.",
  },
  {
    icon: FileSearch,
    title: "Guided, Process-Driven Assistance",
    description:
      "Structured document checklists and pre-filing reconciliations reduce avoidable errors and mismatches.",
  },
  {
    icon: Lock,
    title: "Respectful Handling of Client Data",
    description:
      "We never ask for PAN, Aadhaar, or bank statements on public forms and arrange secure sharing after contact.",
  },
];

const homeFaqs = [
  {
    question: "Is Your Tax Guide an official government website?",
    answer:
      "No. Your Tax Guide is a private tax, accounting, and business-compliance consultancy. We assist clients with preparation, filing support, and compliance guidance.",
    linkHref: "/disclaimer/",
    linkLabel: "Read our Disclaimer",
  },
  {
    question: "Where are your services available?",
    answer:
      "We serve individuals, freelancers, startups, and businesses across India (Pan-India) through online consultation and compliance support.",
    linkHref: "/contact/",
    linkLabel: "Contact Us",
  },
  {
    question: "Which services can I enquire about?",
    answer:
      "You can enquire about Income Tax Return (ITR) filing, GST registration and returns, TDS return filing, business tax compliance, FSSAI, Trademark, MSME/Udyam, and bookkeeping/accounting.",
    linkHref: "/services/",
    linkLabel: "View All Services",
  },
  {
    question: "Should I attach my PAN, Aadhaar, or bank statements in the enquiry form?",
    answer:
      "No. Please do not share PAN, Aadhaar, passwords, OTPs, or financial statements in the public enquiry form. We share a secure document process after initial consultation.",
    linkHref: "/privacy-policy/",
    linkLabel: "View Privacy Policy",
  },
];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* Hero Section */}
      <section className="border-b border-[#dce4f0] bg-gradient-to-b from-[#eef3f9] to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#159447]/30 bg-white px-3.5 py-1 text-xs font-semibold text-[#159447]">
              <span>Online Services in India</span>
              <span className="text-slate-300">&bull;</span>
              <span className="text-[#082F66]">Pan-India Consultancy</span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#082F66] sm:text-5xl sm:leading-[1.12]">
              Tax &amp; Finance Made Simple
            </h1>

            <p className="mt-4 text-lg font-semibold leading-snug text-[#159447] sm:text-xl">
              Income Tax, GST &amp; Business Compliance Services Across India.
            </p>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Your trusted online partner for Income Tax Return Filing, GST
              Registration, GST Returns, TDS, FSSAI, Trademark, MSME and
              Accounting Services.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#enquiry-section"
                className="inline-flex items-center gap-2 rounded-lg bg-[#159447] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#107638]"
              >
                Get Expert Assistance
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 rounded-lg border border-[#082F66] bg-white px-6 py-3 text-sm font-semibold text-[#082F66] transition-colors hover:bg-[#eef3f9]"
              >
                Explore Our Services
              </Link>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-600">
              {siteConfig.privateConsultancyNotice}
            </p>
          </div>

          {/* Tasteful abstract/structured visual */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
                    Structured Compliance Support
                  </p>
                  <p className="mt-1 text-base font-bold text-[#082F66]">
                    Core Advisory Areas
                  </p>
                </div>
                <ShieldCheck className="h-8 w-8 text-[#159447]" aria-hidden="true" />
              </div>

              <ul className="mt-5 space-y-3">
                {[
                  "Online ITR Filing & Income Tax Return Reconciliation",
                  "GST Registration Online & Monthly/Quarterly GST Returns",
                  "TDS Return Filing & Form 16/16A Compliance",
                  "Online Accounting Services & Small Business Bookkeeping",
                  "FSSAI Registration, Trademark Registration India & MSME",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#159447]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-xl bg-[#f6f8fb] p-4 text-xs leading-relaxed text-slate-600">
                Serving clients across <strong>India (Pan-India)</strong> with
                structured online tax and compliance support.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
              Our Services
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
              Online Tax, Registration &amp; Business Compliance Services
            </h2>
          </div>
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082F66] hover:text-[#159447]"
          >
            Explore all services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homepagePricingList.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#dce4f0] bg-white p-6 transition-all hover:border-[#159447]/60 hover:shadow-md"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef3f9] text-[#082F66] transition-colors group-hover:bg-[#159447] group-hover:text-white">
                  <ServiceIcon name={item.iconName} className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#082F66]/70">
                  {item.category}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#082F66]">
                  <Link
                    href={`/services/${item.serviceSlug}/`}
                    className="hover:text-[#159447]"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm font-bold text-[#159447]">
                  {item.priceLabel}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                <Link
                  href={`/services/${item.serviceSlug}/`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#082F66] hover:text-[#159447]"
                >
                  Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/contact/?service=${encodeURIComponent(item.enquiryServiceName)}`}
                  className="inline-flex items-center rounded-lg bg-[#159447] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#107638]"
                >
                  Get Assistance
                </Link>
              </div>
            </div>
          ))}

          <div className="group flex flex-col justify-between rounded-2xl border border-[#159447]/30 bg-[#f2fbf5] p-6 transition-all hover:border-[#159447] hover:shadow-md">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#159447] text-white">
                <MessageSquareText className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#159447]">
                Custom Requirement
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#082F66]">
                Need Combined Support?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Not sure which filing or registration applies first? Share your
                requirement and we will guide you on the right scope.
              </p>
            </div>
            <div className="mt-5 border-t border-[#159447]/15 pt-4">
              <Link
                href="/contact/"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#159447] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#107638]"
              >
                Get Assistance
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-xl border border-[#dce4f0] bg-[#f6f8fb] px-4 py-3 text-xs leading-relaxed text-slate-600">
          {PRICING_DISCLAIMER}
        </p>
      </section>

      {/* Who We Help */}
      <section className="border-y border-[#dce4f0] bg-[#f6f8fb] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
              Who We Help
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
              Tailored Support Across Every Stage
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you are filing an individual return or managing recurring
              business compliance, we adapt our support to your structure.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {whoWeHelp.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#dce4f0] bg-white p-5"
              >
                <Users className="h-5 w-5 text-[#159447]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-bold text-[#082F66]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
            How It Works
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
            A Clear, Five-Step Process
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-5">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#dce4f0] bg-white p-5"
            >
              <span className="inline-block rounded-md bg-[#eef3f9] px-2.5 py-1 text-xs font-bold text-[#082F66]">
                Step {item.step}
              </span>
              <h3 className="mt-3 text-base font-bold text-[#082F66]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-[#dce4f0] bg-[#eef3f9]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
              Our Approach
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
              Why Clients Work With Your Tax Guide
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#dce4f0] bg-white p-6"
                >
                  <Icon className="h-6 w-6 text-[#159447]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-bold text-[#082F66]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
            Common Questions Answered
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {homeFaqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-[#dce4f0] bg-white p-6"
            >
              <h3 className="text-base font-bold text-[#082F66]">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </p>
              <Link
                href={faq.linkHref}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#159447] hover:underline"
              >
                {faq.linkLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Tax & Compliance Insights */}
      <section className="border-y border-[#dce4f0] bg-[#f6f8fb] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
                Resources
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
                Latest Tax &amp; Compliance Insights
              </h2>
            </div>
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082F66] hover:text-[#159447]"
            >
              View all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {blogArticles.slice(0, 4).map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-xl border border-[#dce4f0] bg-white p-5"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#eef3f9] px-2.5 py-0.5 text-xs font-semibold text-[#082F66]">
                    {article.category}
                  </span>
                  <h3 className="mt-3 text-base font-bold leading-snug text-[#082F66]">
                    <Link
                      href={`/blog/${article.slug}/`}
                      className="hover:text-[#159447]"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span>Updated {article.updatedAt}</span>
                  <span>{article.readingTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA & Enquiry Section */}
      <section id="enquiry-section" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
              Get Started
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
              Request a Consultation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Tell us briefly what you need help with. Whether it is ITR filing,
              GST registration, recurring compliance, or bookkeeping, we will
              review your requirement and guide you on the next steps.
            </p>

            <div className="mt-6 space-y-3 rounded-xl border border-[#dce4f0] bg-[#f6f8fb] p-5 text-sm text-slate-700">
              <p>
                <strong className="text-[#082F66]">Service Area:</strong>{" "}
                {siteConfig.serviceArea.coverageNote}
              </p>
              <p>
                <strong className="text-[#082F66]">Email:</strong>{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-[#159447] hover:underline"
                >
                  {siteConfig.email}
                </a>
              </p>
              {siteConfig.phone && (
                <p>
                  <strong className="text-[#082F66]">Phone:</strong>{" "}
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="font-medium text-[#159447] hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </p>
              )}
              {siteConfig.whatsappNumber && (
                <p>
                  <strong className="text-[#082F66]">WhatsApp:</strong>{" "}
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#159447] hover:underline"
                  >
                    Chat directly on WhatsApp
                  </a>
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm compact sourcePage="/" />
          </div>
        </div>
      </section>
    </>
  );
}
