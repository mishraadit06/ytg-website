import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  PRICING_DISCLAIMER,
  serviceCategoriesOrder,
  servicePricingList,
} from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Tax, GST, Registration & Accounting Services | ${siteConfig.name}`,
  description:
    "Explore our full range of online tax and compliance services with transparent starting prices: ITR filing, GST registration & returns, TDS, FSSAI, Trademark, MSME/Udyam, and accounting.",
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
            Services &amp; Starting Prices
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Tax, Compliance &amp; Business Services
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
            Explore our online services across India with transparent starting
            prices. Select any service to view scope, document checklists, and
            FAQs, or request assistance directly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        {serviceCategoriesOrder.map((category) => {
          const items = servicePricingList.filter(
            (item) => item.category === category
          );
          if (items.length === 0) return null;

          return (
            <div key={category}>
              <h2 className="border-b border-[#dce4f0] pb-2.5 text-xl font-bold text-[#082F66] sm:text-2xl">
                {category}
              </h2>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm transition-all hover:border-[#159447]/60 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef3f9] text-[#082F66]">
                          <ServiceIcon name={item.iconName} className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-[#f2fbf5] px-3 py-1 text-xs font-bold text-[#159447]">
                          {item.priceLabel}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-bold text-[#082F66]">
                        <Link
                          href={`/services/${item.serviceSlug}/`}
                          className="hover:text-[#159447]"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <Link
                        href={`/services/${item.serviceSlug}/`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082F66] hover:text-[#159447]"
                      >
                        View details
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/contact/?service=${encodeURIComponent(item.enquiryServiceName)}`}
                        className="inline-flex items-center rounded-lg bg-[#159447] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#107638]"
                      >
                        Get Assistance
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <p className="rounded-xl border border-[#dce4f0] bg-[#f6f8fb] px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {PRICING_DISCLAIMER}
        </p>
      </section>
    </>
  );
}
