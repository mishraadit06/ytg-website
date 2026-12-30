import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Disclaimer | ${siteConfig.name}`,
  description:
    "Read the Disclaimer of Your Tax Guide covering tax and compliance information, private consultancy services, government approvals and website usage.",
  path: "/disclaimer/",
});

const tocItems = [
  { id: "private-consultancy", label: "1. Private Consultancy – Not a Government Website" },
  { id: "informational-content", label: "2. Informational Content Only" },
  { id: "statutory-rules", label: "3. Statutory Rules, Regulations and Government Updates" },
  { id: "no-guarantee", label: "4. No Guarantee of Government Approval or Outcomes" },
  { id: "client-information", label: "5. Accuracy of Client-Provided Information" },
  { id: "professional-services", label: "6. Professional Services and Engagement" },
  { id: "third-party-portals", label: "7. Third-Party Websites and Government Portals" },
  { id: "limitation-of-liability", label: "8. Limitation of Liability" },
  { id: "intellectual-property", label: "9. Intellectual Property" },
  { id: "updates", label: "10. Updates to This Disclaimer" },
  { id: "contact-information", label: "11. Contact Information" },
];

export default function DisclaimerPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Disclaimer",
        item: `${siteConfig.url}/disclaimer/`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="border-b border-[#dce4f0] bg-gradient-to-b from-[#eef3f9] to-white py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-600">
            <Link href="/" className="hover:text-[#082F66]">
              Home
            </Link>{" "}
            / <span className="font-semibold text-[#082F66]">Disclaimer</span>
          </nav>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Disclaimer
          </h1>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-xs font-medium text-slate-600">
            <span>
              <strong className="text-[#082F66]">Effective Date:</strong> 30
              December 2026
            </span>
            <span>
              <strong className="text-[#082F66]">Last Updated:</strong> 30
              December 2026
            </span>
            <span>
              <strong className="text-[#082F66]">Website:</strong>{" "}
              <a
                href="https://yourtaxguide.co.in/"
                className="text-[#159447] hover:underline"
              >
                https://yourtaxguide.co.in/
              </a>
            </span>
            <span>
              <strong className="text-[#082F66]">Business:</strong> Your Tax Guide
            </span>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          <p>
            The information provided on the Your Tax Guide website is subject to
            the following disclaimer. By accessing or using this website, you
            acknowledge and agree to the terms outlined below.
          </p>
        </div>

        {/* Subtle Table of Contents */}
        <nav
          aria-label="Disclaimer sections"
          className="mt-8 rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-5 sm:p-6"
        >
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#082F66]">
            Table of Contents
          </h2>
          <ul className="mt-3 grid gap-2 text-xs sm:grid-cols-2 sm:text-sm">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="font-medium text-[#082F66] transition-colors hover:text-[#159447] hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-slate-700 sm:text-base">
          {/* 1. Private Consultancy – Not a Government Website */}
          <section id="private-consultancy" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              1. Private Consultancy &ndash; Not a Government Website
            </h2>
            <p className="mt-3">
              Your Tax Guide is a private tax, accounting and
              business-compliance consultancy. It is not a government
              department, statutory authority or official government portal.
            </p>
            <p className="mt-3">
              Any references to Income Tax, GST, TDS, FSSAI, Trademark, MSME /
              Udyam or other government portals are solely for describing
              compliance assistance services provided to clients.
            </p>
            <p className="mt-3">
              Your Tax Guide is not affiliated with, endorsed by or officially
              associated with any government department or authority unless
              expressly stated otherwise.
            </p>
          </section>

          {/* 2. Informational Content Only */}
          <section id="informational-content" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              2. Informational Content Only
            </h2>
            <p className="mt-3">
              Articles, guides, checklists, social media content and service
              descriptions published on this website are provided for general
              informational and educational purposes only.
            </p>
            <p className="mt-3">
              They do not constitute formal legal, tax, accounting or financial
              advice and should not be treated as a substitute for professional
              advice based on your individual circumstances.
            </p>
            <p className="mt-3">
              Viewing this website, contacting us or submitting an enquiry does
              not automatically establish a professional client-advisor
              relationship. Such a relationship begins only after the relevant
              service engagement has been accepted and confirmed.
            </p>
          </section>

          {/* 3. Statutory Rules, Regulations and Government Updates */}
          <section id="statutory-rules" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              3. Statutory Rules, Regulations and Government Updates
            </h2>
            <p className="mt-3">
              Tax laws, statutory thresholds, filing requirements, due dates,
              government fees, exemptions, rules and portal procedures may
              change from time to time through notifications, circulars,
              amendments or other communications issued by relevant authorities.
            </p>
            <p className="mt-3">
              Although we aim to provide accurate and updated information, we do
              not guarantee that every article, checklist or website statement
              reflects the latest legal or regulatory position at all times.
            </p>
            <p className="mt-3">
              Visitors should verify important requirements and deadlines
              through the relevant official government portals or seek
              appropriate professional assistance before taking action.
            </p>
          </section>

          {/* 4. No Guarantee of Government Approval or Outcomes */}
          <section id="no-guarantee" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              4. No Guarantee of Government Approval or Outcomes
            </h2>
            <p className="mt-3">
              Your Tax Guide provides assistance with tax filing, registrations,
              returns and other compliance-related services.
            </p>
            <p className="mt-3">
              However, final approvals, registrations, refunds, processing
              timelines, notices and other decisions are subject to the
              applicable laws and the discretion or procedures of the relevant
              government authorities.
            </p>
            <p className="mt-3">We do not guarantee:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Approval of GST, FSSAI, MSME or other registrations.</li>
              <li>
                Acceptance or processing of applications within a specific
                timeframe.
              </li>
              <li>A particular income tax refund amount or refund date.</li>
              <li>
                Acceptance of any tax return, claim or application without
                queries.
              </li>
              <li>A specific legal, tax or financial outcome.</li>
            </ul>
            <p className="mt-3">
              All outcomes depend on the facts of each case, applicable law,
              government procedures and the accuracy of information and documents
              supplied by the client.
            </p>
          </section>

          {/* 5. Accuracy of Client-Provided Information */}
          <section id="client-information" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              5. Accuracy of Client-Provided Information
            </h2>
            <p className="mt-3">
              Clients are responsible for providing complete, accurate, genuine
              and up-to-date information and documents required for their
              requested services.
            </p>
            <p className="mt-3">
              Your Tax Guide shall not be responsible for errors, omissions,
              delays, penalties or adverse consequences arising from incorrect,
              incomplete, misleading or delayed information provided by clients,
              subject to applicable law.
            </p>
            <p className="mt-3">
              Clients should carefully review their returns, applications,
              declarations and other documents before authorising submission
              wherever applicable.
            </p>
          </section>

          {/* 6. Professional Services and Engagement */}
          <section id="professional-services" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              6. Professional Services and Engagement
            </h2>
            <p className="mt-3">
              The availability of a service on this website does not
              automatically mean that Your Tax Guide has accepted responsibility
              for handling that service.
            </p>
            <p className="mt-3">
              The scope of work, applicable professional fees, required
              documents, timelines and responsibilities will be communicated
              separately during the service engagement.
            </p>
            <p className="mt-3">
              Any additional work, representation, litigation support or
              advisory service will be subject to separate confirmation and
              agreement, where applicable.
            </p>
          </section>

          {/* 7. Third-Party Websites and Government Portals */}
          <section id="third-party-portals" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              7. Third-Party Websites and Government Portals
            </h2>
            <p className="mt-3">
              This website may contain links to external websites, including
              government portals and third-party service providers, for visitor
              convenience.
            </p>
            <p className="mt-3">
              Your Tax Guide does not own or control these external websites and
              is not responsible for their content, accuracy, availability,
              security or privacy practices.
            </p>
            <p className="mt-3">
              Visitors are advised to review the applicable terms, policies and
              instructions of external websites before using them.
            </p>
          </section>

          {/* 8. Limitation of Liability */}
          <section id="limitation-of-liability" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              8. Limitation of Liability
            </h2>
            <p className="mt-3">
              To the extent permitted by applicable law, Your Tax Guide shall
              not be liable for losses or damages arising from:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Reliance on general information published on this website
                without obtaining appropriate advice.
              </li>
              <li>
                Changes in applicable laws, regulations or government
                procedures.
              </li>
              <li>Errors or omissions in information supplied by clients.</li>
              <li>
                Delays, interruptions or technical issues involving external
                government portals or third-party platforms.
              </li>
              <li>
                Decisions, actions or processing delays of government
                authorities.
              </li>
              <li>
                Unauthorised access or events beyond our reasonable control.
              </li>
            </ul>
            <p className="mt-3">
              Nothing in this Disclaimer excludes or limits any liability that
              cannot legally be excluded or limited under applicable law.
            </p>
          </section>

          {/* 9. Intellectual Property */}
          <section id="intellectual-property" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              9. Intellectual Property
            </h2>
            <p className="mt-3">
              Unless otherwise stated, the website content, text, graphics,
              branding, logos, design elements and original educational
              materials published by Your Tax Guide are intended for
              informational and business use and are protected by applicable
              intellectual property laws.
            </p>
            <p className="mt-3">
              No content may be copied, reproduced, republished or commercially
              distributed without prior permission, except where permitted by
              law.
            </p>
            <p className="mt-3">
              Government names, logos, marks and third-party trademarks remain
              the property of their respective owners.
            </p>
          </section>

          {/* 10. Updates to This Disclaimer */}
          <section id="updates" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              10. Updates to This Disclaimer
            </h2>
            <p className="mt-3">
              Your Tax Guide reserves the right to revise or update this
              Disclaimer from time to time to reflect changes in its services,
              website content, business practices or applicable laws.
            </p>
            <p className="mt-3">
              Any updated version will be published on this page with a revised
              &ldquo;Last Updated&rdquo; date.
            </p>
            <p className="mt-3">
              Visitors are encouraged to review this page periodically.
            </p>
          </section>

          {/* 11. Contact Information */}
          <section
            id="contact-information"
            className="scroll-mt-24 rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-[#082F66]">
              11. Contact Information
            </h2>
            <p className="mt-3">
              For questions or clarification regarding this Disclaimer or the
              services offered by Your Tax Guide, please contact us:
            </p>
            <div className="mt-4 space-y-1.5 text-sm">
              <p className="font-bold text-[#082F66]">Your Tax Guide</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:connect@yourtaxguide.co.in"
                  className="font-semibold text-[#159447] hover:underline"
                >
                  connect@yourtaxguide.co.in
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919259584712"
                  className="font-semibold text-[#082F66] hover:text-[#159447] hover:underline"
                >
                  9259584712
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://yourtaxguide.co.in/"
                  className="font-semibold text-[#159447] hover:underline"
                >
                  https://yourtaxguide.co.in/
                </a>
              </p>
            </div>
          </section>
        </div>

        <div className="mt-10 border-t border-[#dce4f0] pt-6 text-xs font-semibold tracking-wide text-[#159447]">
          Your Tax Guide &ndash; Tax &amp; Finance Made Simple.
        </div>
      </article>
    </>
  );
}
