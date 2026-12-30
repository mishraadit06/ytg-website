import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Tax, GST, Registration & Accounting Services | ${siteConfig.name}`,
  description:
    "Explore our full range of private tax and compliance services: ITR filing, GST registration & returns, TDS, business tax compliance, FSSAI, Trademark, MSME/Udyam, and accounting.",
  path: "/services/",
});

export default function ServicesHubPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/services/`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="border-b border-[#dce4f0] bg-[#eef3f9]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
            Services Directory
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Tax, Compliance &amp; Business Services
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
            Select a service below to view who it is for, what our support
            covers, typical document requirements, and frequently asked questions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service) => (
            <div
              key={service.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef3f9] text-[#082F66]">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#f6f8fb] px-3 py-1 text-xs font-semibold text-[#159447]">
                    {service.group}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#082F66]">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <Link
                  href={`/services/${service.slug}/`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082F66] hover:text-[#159447]"
                >
                  View details
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/contact/?service=${encodeURIComponent(service.shortTitle)}`}
                  className="text-xs font-semibold text-[#159447] hover:underline"
                >
                  Enquire &rarr;
                </Link>
              </div>
            </div>
          ))}

          <div className="flex flex-col justify-between rounded-2xl border border-[#159447]/30 bg-[#f2fbf5] p-6 shadow-sm">
            <div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#159447]">
                Consultation
              </span>
              <h2 className="mt-4 text-xl font-bold text-[#082F66]">
                Need Combined or Ongoing Support?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Tell us about your tax, GST, TDS, accounting, or registration
                needs and we will help structure the right scope.
              </p>
            </div>
            <div className="mt-6 border-t border-[#159447]/15 pt-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#159447] hover:underline"
              >
                Get Expert Assistance
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
