import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Contact Us | ${siteConfig.name}`,
  description:
    "Submit a consultation enquiry to Your Tax Guide for ITR filing, GST, TDS, business compliance, FSSAI, Trademark, MSME/Udyam, or accounting support across India. Registered in Agra, Uttar Pradesh.",
  path: "/contact/",
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${siteConfig.url}/contact/`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="border-b border-[#dce4f0] bg-[#eef3f9]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
            Contact {siteConfig.name}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Get a Consultation
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
            Share your requirement using the enquiry form below. We will review
            your details and follow up via your preferred contact method.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#082F66]">
                Contact Details &amp; Service Area
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#159447]" />
                  <div>
                    <p className="font-semibold text-[#082F66]">
                      Registered Location &amp; Service Coverage
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      {siteConfig.serviceArea.coverageNote}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#159447]" />
                  <div>
                    <p className="font-semibold text-[#082F66]">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 block break-all text-[#159447] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                {siteConfig.phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#159447]" />
                    <div>
                      <p className="font-semibold text-[#082F66]">Phone</p>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        className="mt-0.5 block text-[#159447] hover:underline"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>
                )}

                {siteConfig.whatsappNumber && (
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#159447]" />
                    <div>
                      <p className="font-semibold text-[#082F66]">WhatsApp</p>
                      <a
                        href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^\d]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-[#159447] hover:underline"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-6 text-sm leading-relaxed text-slate-700">
              <div className="flex items-center gap-2 font-bold text-[#082F66]">
                <ShieldCheck className="h-5 w-5 text-[#159447]" />
                <span>Private Consultancy Notice</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {siteConfig.privateConsultancyNotice}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultService={service || ""}
              sourcePage="/contact/"
            />
          </div>
        </div>
      </section>
    </>
  );
}
