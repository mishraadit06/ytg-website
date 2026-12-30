import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Info } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getPricingForServiceSlug, PRICING_DISCLAIMER } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { blogArticles } from "@/data/blog";
import { getServiceBySlug, servicesData } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = servicesData.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );
  const relatedArticles = blogArticles.filter((a) =>
    service.relatedBlogSlugs.includes(a.slug)
  );
  const servicePricing = getPricingForServiceSlug(service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: "India",
    url: `${siteConfig.url}/services/${service.slug}/`,
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: service.shortTitle,
        item: `${siteConfig.url}/services/${service.slug}/`,
      },
    ],
  };

  const faqJsonLd =
    service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      {/* Header */}
      <section className="border-b border-[#dce4f0] bg-[#eef3f9]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-600">
            <Link href="/" className="hover:text-[#082F66]">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/services/" className="hover:text-[#082F66]">
              Services
            </Link>{" "}
            / <span className="font-semibold text-[#082F66]">{service.shortTitle}</span>
          </nav>

          <div className="mt-5 flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#082F66] shadow-sm">
              <ServiceIcon name={service.iconName} className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
                {service.group} &bull; Pan-India Online Support
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
                {service.heroLead}
              </p>

              {servicePricing.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {servicePricing.map((pricing) => (
                    <div
                      key={pricing.id}
                      className="rounded-xl border border-[#159447]/30 bg-white px-4 py-2.5 shadow-sm"
                    >
                      {servicePricing.length > 1 && (
                        <p className="text-xs font-semibold text-[#082F66]">
                          {pricing.title}
                        </p>
                      )}
                      <p className="text-sm font-bold text-[#159447] sm:text-base">
                        {pricing.priceLabel}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-3 max-w-3xl text-xs leading-relaxed text-slate-600">
                {PRICING_DISCLAIMER}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#159447] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#107638]"
                >
                  Enquire About {service.shortTitle}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center rounded-lg border border-[#082F66] bg-white px-5 py-2.5 text-sm font-semibold text-[#082F66] hover:bg-[#eef3f9]"
                >
                  All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="text-xl font-bold text-[#082F66]">
                Who This Service Is For
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                {service.whoIsItFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#159447]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#082F66]">
                Scope of Support
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                {service.scopeOfSupport.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#159447]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-6">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#082F66]" />
                <h2 className="text-lg font-bold text-[#082F66]">
                  Typical Documents &amp; Information Needed
                </h2>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {service.documentsChecklist.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#159447]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#dce4f0] bg-white p-3 text-xs leading-relaxed text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#082F66]" />
                <span>{service.processNote}</span>
              </div>
            </div>

            {/* FAQs */}
            {service.faqs.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#082F66]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4 space-y-4">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-[#dce4f0] bg-white p-5"
                    >
                      <h3 className="text-base font-bold text-[#082F66]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#082F66]">
                  Related Services
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}/`}
                      className="rounded-xl border border-[#dce4f0] bg-white p-4 transition-colors hover:border-[#159447]"
                    >
                      <p className="text-xs font-semibold text-[#159447]">
                        {rel.group}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#082F66]">
                        {rel.shortTitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Related Blog Articles */}
            {relatedArticles.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#082F66]">
                  Helpful Guides &amp; Resources
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {relatedArticles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/blog/${article.slug}/`}
                      className="rounded-xl border border-[#dce4f0] bg-[#f6f8fb] p-4 transition-colors hover:border-[#159447]"
                    >
                      <p className="text-xs font-semibold text-[#159447]">
                        {article.category}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#082F66]">
                        {article.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column: Enquiry Form */}
          <div id="service-enquiry" className="lg:col-span-5">
            <div className="sticky top-24">
              <h2 className="mb-3 text-xl font-bold text-[#082F66]">
                Enquire for {service.shortTitle}
              </h2>
              <EnquiryForm
                compact
                defaultService={service.shortTitle}
                sourcePage={`/services/${service.slug}/`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
