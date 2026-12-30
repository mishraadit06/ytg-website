import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `About Us | ${siteConfig.name}`,
  description:
    "Learn about Your Tax Guide, a private tax, accounting, and business-compliance consultancy serving clients across India (Pan-India), registered in Agra, Uttar Pradesh.",
  path: "/about/",
});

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

      <section className="border-b border-[#dce4f0] bg-[#eef3f9]/60 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
            About {siteConfig.name}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Practical, Client-First Tax &amp; Compliance Support
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
            {siteConfig.name} is a private tax, finance, accounting, and
            business-compliance consultancy dedicated to making statutory filings
            and business registrations clear and manageable.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-[#082F66]">Our Purpose &amp; Focus</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Navigating income tax returns, GST compliance, TDS filings, and
            business registrations can feel overwhelming when rules and portal
            workflows keep evolving. Our goal is to provide structured,
            easy-to-follow guidance so individuals, freelancers, startups, and
            small businesses can stay organised without unnecessary confusion.
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Registered in <strong>Agra, Uttar Pradesh, India</strong>, we serve
            clients across <strong>India (Pan-India)</strong> through structured
            online consultation and compliance assistance.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#dce4f0] bg-white p-6">
            <h3 className="text-lg font-bold text-[#082F66]">Our Values</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {[
                "Clarity over complexity in every client conversation",
                "Accurate documentation and pre-filing verification",
                "Transparent scope before any engagement begins",
                "Responsible handling of sensitive taxpayer records",
              ].map((value) => (
                <li key={value} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#159447]" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-6">
            <h3 className="text-lg font-bold text-[#082F66]">
              Private Consultancy Notice
            </h3>
            <div className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-slate-700">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#159447]" />
              <p>
                {siteConfig.privateConsultancyNotice} Statutory fees, approvals,
                and timelines are governed by the respective government portals and
                prevailing law.
              </p>
            </div>
          </div>
        </div>

        {/* Editable placeholder for owner-supplied profile details */}
        <div className="rounded-2xl border border-dashed border-[#082F66]/30 bg-[#eef3f9]/40 p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#082F66]">
            Owner Profile &amp; Credentials (Editable Section)
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            This section is reserved for verified founder details, office hours,
            and confirmed professional credentials supplied by the business owner
            prior to launch.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/services/"
            className="rounded-lg bg-[#082F66] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#051e42]"
          >
            Explore Our Services
          </Link>
          <Link
            href="/contact/"
            className="rounded-lg bg-[#159447] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#107638]"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
