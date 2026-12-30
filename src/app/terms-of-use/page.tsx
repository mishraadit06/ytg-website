import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Terms of Use | ${siteConfig.name}`,
  description:
    "Read the Terms of Use of Your Tax Guide covering website usage, tax consultancy services, client responsibilities, payments and service conditions.",
  path: "/terms-of-use/",
});

const tocItems = [
  { id: "website-use", label: "1. Website Use" },
  { id: "scope-of-services", label: "2. Scope of Services and Engagement" },
  { id: "quotes-and-fees", label: "3. Service Quotes and Professional Fees" },
  { id: "client-responsibility", label: "4. Client Document and Information Responsibility" },
  { id: "payments-refunds", label: "5. Payments, Cancellations and Refunds" },
  { id: "statutory-deadlines", label: "6. Statutory Deadlines and Government Processing" },
  { id: "approvals-outcomes", label: "7. Government Approvals and Service Outcomes" },
  { id: "limitation-of-liability", label: "8. Limitation of Liability" },
  { id: "intellectual-property", label: "9. Intellectual Property" },
  { id: "third-party-links", label: "10. Third-Party Links" },
  { id: "privacy", label: "11. Privacy and Personal Information" },
  { id: "changes", label: "12. Changes to These Terms" },
  { id: "governing-law", label: "13. Governing Law and Jurisdiction" },
  { id: "contact-information", label: "14. Contact Information" },
];

export default function TermsOfUsePage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms of Use",
        item: `${siteConfig.url}/terms-of-use/`,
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
            / <span className="font-semibold text-[#082F66]">Terms of Use</span>
          </nav>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Terms of Use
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
            Welcome to Your Tax Guide. These Terms of Use govern your access to
            and use of our website and the information and services described on
            it.
          </p>
          <p>
            By accessing or using this website, you agree to these Terms of Use.
            If you do not agree with these terms, please discontinue using the
            website.
          </p>
        </div>

        {/* Subtle Table of Contents */}
        <nav
          aria-label="Terms of Use sections"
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
          {/* 1. Website Use */}
          <section id="website-use" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              1. Website Use
            </h2>
            <p className="mt-3">
              By accessing yourtaxguide.co.in, you agree to use this website for
              lawful enquiry and informational purposes only.
            </p>
            <p className="mt-3">You agree not to:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Use the website for any unlawful, fraudulent or misleading
                purpose.
              </li>
              <li>Submit false, misleading or unauthorised information.</li>
              <li>
                Attempt automated scraping, spam submissions or unauthorised
                access.
              </li>
              <li>
                Interfere with the website&apos;s operation, security or
                availability.
              </li>
              <li>
                Introduce malicious software, harmful code or other disruptive
                material.
              </li>
              <li>
                Copy or misuse website content, branding or intellectual
                property without permission.
              </li>
            </ul>
            <p className="mt-3">
              We reserve the right to restrict access where misuse or suspicious
              activity is identified, subject to applicable law.
            </p>
          </section>

          {/* 2. Scope of Services and Engagement */}
          <section id="scope-of-services" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              2. Scope of Services and Engagement
            </h2>
            <p className="mt-3">
              Your Tax Guide provides assistance in areas including:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Income Tax Return Filing and Tax Consultancy.</li>
              <li>GST Registration and GST Return Filing.</li>
              <li>TDS Return Filing and Compliance.</li>
              <li>FSSAI Registration and Licensing Assistance.</li>
              <li>Trademark Registration Assistance.</li>
              <li>MSME / Udyam Registration.</li>
              <li>Accounting and Bookkeeping Services.</li>
              <li>Business and Tax Compliance Assistance.</li>
            </ul>
            <p className="mt-3">
              The availability of a service on the website does not automatically
              constitute acceptance of a service engagement.
            </p>
            <p className="mt-3">
              The specific scope of work, deliverables, required documents,
              professional responsibilities and timelines will be communicated
              individually after reviewing the client&apos;s requirements.
            </p>
            <p className="mt-3">
              A service engagement will be considered confirmed only after the
              relevant terms have been communicated and accepted by both
              parties.
            </p>
          </section>

          {/* 3. Service Quotes and Professional Fees */}
          <section id="quotes-and-fees" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              3. Service Quotes and Professional Fees
            </h2>
            <p className="mt-3">
              Professional consultancy fees are determined individually based on
              the nature, complexity and requirements of each service.
            </p>
            <p className="mt-3">
              Before proceeding, the applicable professional fees and scope of
              work will be communicated to the client.
            </p>
            <p className="mt-3">
              Statutory fees, government portal charges, application fees, stamp
              duties and other official charges, wherever applicable, are
              separate from professional consultancy charges unless expressly
              stated otherwise.
            </p>
            <p className="mt-3">
              Any additional work outside the originally agreed scope may
              attract additional charges, which will be communicated before
              proceeding.
            </p>
          </section>

          {/* 4. Client Document and Information Responsibility */}
          <section id="client-responsibility" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              4. Client Document and Information Responsibility
            </h2>
            <p className="mt-3">
              Clients are responsible for providing complete, accurate, genuine
              and up-to-date information and documents required for their
              selected services.
            </p>
            <p className="mt-3">This may include:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Financial records and statements.</li>
              <li>Invoices and business records.</li>
              <li>Income and deduction details.</li>
              <li>Identity and business-related documents.</li>
              <li>Declarations and supporting information.</li>
              <li>Other documents relevant to the requested service.</li>
            </ul>
            <p className="mt-3">
              Clients must ensure that all information supplied is authentic and
              legally obtained.
            </p>
            <p className="mt-3">
              Your Tax Guide may rely on the information and documents provided
              by clients while delivering the agreed services.
            </p>
            <p className="mt-3">
              Clients should promptly review any returns, applications,
              declarations or documents prepared for their approval and notify
              us of any errors or omissions before submission wherever
              applicable.
            </p>
          </section>

          {/* 5. Payments, Cancellations and Refunds */}
          <section id="payments-refunds" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              5. Payments, Cancellations and Refunds
            </h2>
            <p className="mt-3">
              Professional fees, payment schedules and applicable statutory
              charges will be communicated before commencement of the relevant
              service.
            </p>
            <p className="mt-3">
              Any cancellation, refund or adjustment request will be assessed
              based on the agreed service scope, work already performed,
              applicable statutory charges and relevant legal requirements.
            </p>
            <p className="mt-3">
              Government fees or charges already paid to the relevant
              authorities may be subject to the refund policies of those
              authorities.
            </p>
            <p className="mt-3">
              Nothing in this section overrides any mandatory consumer rights or
              other protections available under applicable law.
            </p>
          </section>

          {/* 6. Statutory Deadlines and Government Processing */}
          <section id="statutory-deadlines" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              6. Statutory Deadlines and Government Processing
            </h2>
            <p className="mt-3">
              Clients are responsible for sharing the required information and
              documents within the timelines communicated by Your Tax Guide.
            </p>
            <p className="mt-3">
              Tax filing due dates, registration requirements, statutory
              procedures and government portal processes may change from time to
              time.
            </p>
            <p className="mt-3">
              Although we aim to provide timely assistance, the completion of a
              service may depend on:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Timely receipt of complete client documents.</li>
              <li>Accuracy of information provided.</li>
              <li>Availability of government portals.</li>
              <li>Processing by relevant authorities.</li>
              <li>Applicable laws, rules and procedural requirements.</li>
            </ul>
            <p className="mt-3">
              Clients should not assume that submitting an enquiry or making a
              payment automatically completes a statutory filing or
              registration.
            </p>
          </section>

          {/* 7. Government Approvals and Service Outcomes */}
          <section id="approvals-outcomes" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              7. Government Approvals and Service Outcomes
            </h2>
            <p className="mt-3">
              Your Tax Guide is a private consultancy and is not a government
              department or official government portal. Please also review our{" "}
              <Link
                href="/disclaimer/"
                className="font-semibold text-[#159447] hover:underline"
              >
                Disclaimer
              </Link>
              .
            </p>
            <p className="mt-3">
              Final approvals, registrations, refunds, assessments and other
              statutory decisions are made by the relevant authorities under
              applicable laws and procedures.
            </p>
            <p className="mt-3">
              We do not guarantee any particular approval, refund amount,
              processing time or outcome.
            </p>
          </section>

          {/* 8. Limitation of Liability */}
          <section id="limitation-of-liability" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              8. Limitation of Liability
            </h2>
            <p className="mt-3">
              To the extent permitted by applicable law, Your Tax Guide shall
              not be liable for delays, penalties or adverse actions arising
              from:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Incomplete, inaccurate or misleading client information.</li>
              <li>Delayed submission of required documents by clients.</li>
              <li>
                Client failure to review or approve documents when requested.
              </li>
              <li>Changes in statutory rules or government procedures.</li>
              <li>
                Government portal outages or technical failures beyond our
                reasonable control.
              </li>
              <li>Delays or decisions made by government authorities.</li>
              <li>
                Third-party service interruptions beyond our reasonable control.
              </li>
            </ul>
            <p className="mt-3">
              Nothing in these Terms excludes or limits any liability that
              cannot legally be excluded or limited under applicable law.
            </p>
          </section>

          {/* 9. Intellectual Property */}
          <section id="intellectual-property" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              9. Intellectual Property
            </h2>
            <p className="mt-3">
              Unless otherwise stated, the content, text, graphics, logo, design
              elements and original materials published on this website belong
              to Your Tax Guide or are used with appropriate permission.
            </p>
            <p className="mt-3">
              You may access and use website content for personal and
              informational purposes.
            </p>
            <p className="mt-3">
              You must not reproduce, modify, distribute, republish or
              commercially exploit website content without prior written
              permission, except where permitted by law.
            </p>
            <p className="mt-3">
              Third-party names, trademarks and logos remain the property of
              their respective owners.
            </p>
          </section>

          {/* 10. Third-Party Links */}
          <section id="third-party-links" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              10. Third-Party Links
            </h2>
            <p className="mt-3">
              Our website may contain links to government portals, external
              websites or third-party services for convenience.
            </p>
            <p className="mt-3">
              Your Tax Guide does not control these external websites and is not
              responsible for their availability, content, security, accuracy
              or policies.
            </p>
            <p className="mt-3">
              Accessing third-party websites is at your own discretion and
              subject to their respective terms and conditions.
            </p>
          </section>

          {/* 11. Privacy and Personal Information */}
          <section id="privacy" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              11. Privacy and Personal Information
            </h2>
            <p className="mt-3">
              The collection and use of personal information through this website
              are governed by our{" "}
              <Link
                href="/privacy-policy/"
                className="font-semibold text-[#159447] hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
            <p className="mt-3">
              Please review our{" "}
              <Link
                href="/privacy-policy/"
                className="font-semibold text-[#159447] hover:underline"
              >
                Privacy Policy
              </Link>{" "}
              before submitting personal information through our enquiry forms or
              other website features.
            </p>
            <p className="mt-3">
              We recommend that you do not submit passwords, OTPs, PAN or
              Aadhaar copies, bank statements or other sensitive financial
              documents through public enquiry forms.
            </p>
          </section>

          {/* 12. Changes to These Terms */}
          <section id="changes" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              12. Changes to These Terms
            </h2>
            <p className="mt-3">
              Your Tax Guide may update these Terms of Use from time to time to
              reflect changes in its services, website functionality, business
              practices or applicable laws.
            </p>
            <p className="mt-3">
              Revised terms will be published on this page with an updated
              &ldquo;Last Updated&rdquo; date.
            </p>
            <p className="mt-3">
              Visitors are encouraged to review this page periodically.
            </p>
          </section>

          {/* 13. Governing Law and Jurisdiction */}
          <section id="governing-law" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              13. Governing Law and Jurisdiction
            </h2>
            <p className="mt-3">
              These Terms of Use shall be governed by the laws of India.
            </p>
            <p className="mt-3">
              Subject to applicable law, disputes arising in connection with the
              use of this website or the services provided by Your Tax Guide
              shall be subject to the jurisdiction of the competent courts in
              the appropriate jurisdiction.
            </p>
          </section>

          {/* 14. Contact Information */}
          <section
            id="contact-information"
            className="scroll-mt-24 rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-[#082F66]">
              14. Contact Information
            </h2>
            <p className="mt-3">
              For questions, concerns or clarification regarding these Terms of
              Use, please{" "}
              <Link
                href="/contact/"
                className="font-semibold text-[#159447] hover:underline"
              >
                Contact Us
              </Link>{" "}
              or reach us directly:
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
