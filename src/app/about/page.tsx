import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  FileCheck2,
  FileText,
  Globe,
  Percent,
  Phone,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${siteConfig.name} | 35+ Years of Experience Behind Modern Online Tax Services`,
  description:
    "Your Tax Guide is an independently established online tax and business compliance firm across India, guided by over 35 years of industry experience.",
  path: "/about/",
});

const aboutServices = [
  {
    title: "Income Tax Return Filing and Tax Consultancy",
    href: "/services/income-tax-return-filing/",
    icon: FileText,
  },
  {
    title: "GST Registration and GST Return Filing",
    href: "/services/gst-registration/",
    icon: FileCheck2,
  },
  {
    title: "TDS Return Filing and Compliance",
    href: "/services/tds-return-filing/",
    icon: Percent,
  },
  {
    title: "FSSAI Registration and Licensing Assistance",
    href: "/services/fssai-services/",
    icon: Utensils,
  },
  {
    title: "Trademark Registration Assistance",
    href: "/services/trademark-registration/",
    icon: BadgeCheck,
  },
  {
    title: "MSME / Udyam Registration",
    href: "/services/msme-udyam-registration/",
    icon: Briefcase,
  },
  {
    title: "Accounting and Bookkeeping Services",
    href: "/services/accounting-services/",
    icon: Calculator,
  },
  {
    title: "Business and Tax Compliance Assistance",
    href: "/services/",
    icon: Building2,
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.url}/about/` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      {/* Hero / Main Section Heading */}
      <section className="border-b border-[#dce4f0] bg-gradient-to-b from-[#eef3f9] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
            Online Tax &amp; Compliance Consultancy Across India
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl lg:text-5xl">
            About Your Tax Guide
          </h1>
          <h2 className="mt-4 max-w-3xl text-lg font-semibold leading-snug text-[#159447] sm:text-2xl">
            Built on 35+ Years of Experience. Focused on Your Financial Future.
          </h2>
        </div>
      </section>

      {/* Two-Column Firm Story + Experience & Business Information */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Firm Narrative */}
          <div className="space-y-5 text-base leading-relaxed text-slate-700 lg:col-span-7">
            <p>
              Your Tax Guide is an independently established tax and business
              compliance firm built with the vision of making tax, finance and
              regulatory compliance simple, accessible and hassle-free.
            </p>
            <p>
              The firm is led by a new generation of professionals and operates
              under the guidance of an experienced member who brings over{" "}
              <strong className="font-semibold text-[#082F66]">
                35 years of experience in the tax and business consultancy field
              </strong>
              .
            </p>
            <p>
              This combination of experience, practical knowledge and a modern
              approach allows us to understand the changing needs of individuals,
              professionals, startups and established businesses.
            </p>
            <p>
              We aim to provide clear guidance, personalised assistance and
              convenient online services to clients across India.
            </p>

            <div className="pt-2">
              <div className="flex items-start gap-3 rounded-xl border border-[#dce4f0] bg-[#f6f8fb] p-4 text-xs leading-relaxed text-slate-600">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#159447]" />
                <div>
                  <p>
                    {siteConfig.privateConsultancyNotice} Statutory fees,
                    approvals, and timelines are governed by the respective
                    government portals and prevailing law.
                  </p>
                  <p className="mt-1.5 font-medium text-[#082F66]">
                    Registered in Agra, Uttar Pradesh, India &bull; Serving
                    clients online across India.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Experience Highlight & Business Information */}
          <aside className="space-y-6 lg:col-span-5">
            {/* Experience Highlight Card */}
            <div className="rounded-2xl border border-[#dce4f0] bg-[#082F66] p-6 text-white shadow-sm sm:p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                  <Image
                    src="/images/logo-256.png"
                    alt={`${siteConfig.name} — ${siteConfig.tagline} logo`}
                    width={56}
                    height={56}
                    className="h-13 w-13 object-contain"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#159447] px-3 py-1 text-xs font-semibold text-white">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Industry Guidance
                  </span>
                  <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    35+ Years of Experience
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                Backed by over 35 years of experienced guidance in tax and
                business consultancy, combined with modern, accessible online
                service delivery.
              </p>
            </div>

            {/* Business Information Card */}
            <div className="rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#082F66]">
                Business Information
              </h3>
              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-medium text-slate-500">Business Name</dt>
                  <dd className="font-semibold text-[#082F66]">Your Tax Guide</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-medium text-slate-500">Service Coverage</dt>
                  <dd className="font-semibold text-[#159447]">Across India</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-medium text-slate-500">
                    Experience Behind the Firm
                  </dt>
                  <dd className="font-semibold text-[#082F66]">35+ Years</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                    <Phone className="h-3.5 w-3.5 text-[#159447]" aria-hidden="true" />
                    Contact
                  </dt>
                  <dd>
                    <a
                      href="tel:+919259584712"
                      className="font-semibold text-[#082F66] hover:text-[#159447] hover:underline"
                    >
                      9259584712
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                    <Globe className="h-3.5 w-3.5 text-[#159447]" aria-hidden="true" />
                    Website
                  </dt>
                  <dd>
                    <a
                      href="https://yourtaxguide.co.in/"
                      className="font-semibold text-[#159447] hover:underline"
                    >
                      https://yourtaxguide.co.in/
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Our Services Grid */}
      <section className="border-y border-[#dce4f0] bg-[#f6f8fb] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
              What We Offer
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
              Our Services
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutServices.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#dce4f0] bg-white p-5 shadow-sm transition-all hover:border-[#159447]/60 hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef3f9] text-[#082F66] transition-colors group-hover:bg-[#159447] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold leading-snug text-[#082F66]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#159447]">
                    Explore service
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach & CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#dce4f0] bg-white p-8 shadow-sm sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
                Our Approach
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#082F66] sm:text-3xl">
                Experience You Can Trust. Service You Can Rely On.
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                We believe that tax and business compliance should not be
                complicated. Our focus is on understanding each client&apos;s
                requirements, explaining the process clearly and providing
                practical assistance throughout the compliance journey.
              </p>
              <p className="text-base leading-relaxed text-slate-700">
                With a foundation of over 35 years of industry experience and a
                commitment to modern online services, Your Tax Guide aims to be
                a dependable partner for individuals and businesses across India.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#159447] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#107638]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services/"
                className="inline-flex items-center justify-center rounded-lg border border-[#082F66] bg-white px-6 py-3 text-sm font-semibold text-[#082F66] transition-colors hover:bg-[#eef3f9]"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
