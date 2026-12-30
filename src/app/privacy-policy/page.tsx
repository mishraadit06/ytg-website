import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Privacy Policy | ${siteConfig.name}`,
  description:
    "Read the Privacy Policy of Your Tax Guide to understand how we collect, use, protect and manage personal information submitted through our website.",
  path: "/privacy-policy/",
});

const tocItems = [
  { id: "information-we-collect", label: "1. Information We Collect" },
  { id: "how-we-use", label: "2. How We Use Your Information" },
  { id: "sharing", label: "3. Sharing of Personal Information" },
  { id: "cookies", label: "4. Cookies and Website Analytics" },
  { id: "data-security", label: "5. Data Security" },
  { id: "data-retention", label: "6. Data Retention" },
  { id: "privacy-rights", label: "7. Your Privacy Rights" },
  { id: "third-party", label: "8. Third-Party Websites and Services" },
  { id: "childrens-privacy", label: "9. Children's Privacy" },
  { id: "changes", label: "10. Changes to This Privacy Policy" },
  { id: "contact-grievance", label: "11. Contact and Grievance Redressal" },
];

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: `${siteConfig.url}/privacy-policy/`,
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
            / <span className="font-semibold text-[#082F66]">Privacy Policy</span>
          </nav>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Privacy Policy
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
        {/* Intro */}
        <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          <p>
            At Your Tax Guide, we respect your privacy and are committed to
            protecting the personal information you share with us. This Privacy
            Policy explains what information we collect, how we use it, how it is
            protected and what choices you have when using our website and
            services.
          </p>
          <p>
            By accessing our website or submitting an enquiry, you acknowledge
            that you have read this Privacy Policy.
          </p>
        </div>

        {/* Subtle Table of Contents */}
        <nav
          aria-label="Privacy Policy sections"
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
          {/* 1. Information We Collect */}
          <section id="information-we-collect" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              1. Information We Collect
            </h2>
            <p className="mt-3">
              When you visit our website or submit an enquiry, we may collect the
              following information that you voluntarily provide:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Full name</li>
              <li>Mobile number</li>
              <li>Email address</li>
              <li>Service you are interested in</li>
              <li>Business or entity type, if applicable</li>
              <li>Preferred contact method</li>
              <li>Brief description of your requirement</li>
            </ul>
            <p className="mt-3">
              We may also collect limited technical information, such as your IP
              address, browser type, device information and website usage data
              through cookies or similar technologies, where enabled.
            </p>

            <div className="mt-5 rounded-xl border border-[#082F66]/20 bg-[#eef3f9]/60 p-5">
              <h3 className="text-base font-bold text-[#082F66]">
                Important: Sensitive Information
              </h3>
              <p className="mt-2 text-sm">
                Please do not submit sensitive personal or financial information
                through our public enquiry form, including:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                <li>PAN or Aadhaar numbers or copies</li>
                <li>Bank account details or bank statements</li>
                <li>Income Tax Returns</li>
                <li>Passwords, login credentials or OTPs</li>
                <li>Credit or debit card information</li>
                <li>Other confidential financial documents</li>
              </ul>
              <p className="mt-3 text-sm">
                If documents are required for a requested tax or compliance
                service, we will communicate the appropriate method for securely
                sharing them separately.
              </p>
            </div>
          </section>

          {/* 2. How We Use Your Information */}
          <section id="how-we-use" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              2. How We Use Your Information
            </h2>
            <p className="mt-3">
              We may use the information collected for the following purposes:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>To respond to your enquiries and service requests.</li>
              <li>
                To contact you regarding Income Tax, GST and other selected
                services.
              </li>
              <li>
                To understand your requirements and provide relevant assistance.
              </li>
              <li>To communicate updates regarding your requested services.</li>
              <li>To maintain internal enquiry and business records.</li>
              <li>
                To improve our website, customer experience and service
                delivery.
              </li>
              <li>
                To comply with applicable legal and regulatory requirements.
              </li>
              <li>
                To prevent spam, fraudulent activity and misuse of our website.
              </li>
            </ul>
            <p className="mt-3">
              We will not use your enquiry information for unrelated promotional
              communications without an appropriate basis and, where required,
              your consent.
            </p>
          </section>

          {/* 3. Sharing of Personal Information */}
          <section id="sharing" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              3. Sharing of Personal Information
            </h2>
            <p className="mt-3">
              Your Tax Guide does not sell or rent your personal information to
              third parties.
            </p>
            <p className="mt-3">
              We may share relevant information only where necessary with:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Website hosting and infrastructure providers.</li>
              <li>Database and storage service providers.</li>
              <li>Transactional email and communication providers.</li>
              <li>Website security and spam-protection providers.</li>
              <li>
                Professional advisers or service partners involved in fulfilling
                your requested service, where appropriate.
              </li>
              <li>
                Government authorities or regulatory bodies when required by
                applicable law.
              </li>
            </ul>
            <p className="mt-3">
              Third-party service providers are expected to handle information
              responsibly and only for the purposes for which they are engaged.
            </p>
          </section>

          {/* 4. Cookies and Website Analytics */}
          <section id="cookies" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              4. Cookies and Website Analytics
            </h2>
            <p className="mt-3">
              Our website may use cookies and similar technologies to:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Ensure essential website functionality.</li>
              <li>Improve website performance and user experience.</li>
              <li>Understand visitor interactions and website traffic.</li>
              <li>Protect the website against spam and suspicious activity.</li>
            </ul>
            <p className="mt-3">
              We may use services such as Google Analytics 4 or similar analytics
              tools if configured.
            </p>
            <p className="mt-3">
              Where consent is required, non-essential analytics and tracking
              technologies will be used only after obtaining the appropriate
              consent.
            </p>
            <p className="mt-3">
              You can manage or disable cookies through your browser settings.
              Disabling certain cookies may affect some website functionality.
            </p>
          </section>

          {/* 5. Data Security */}
          <section id="data-security" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              5. Data Security
            </h2>
            <p className="mt-3">
              We take reasonable technical and organisational measures to protect
              personal information against unauthorised access, disclosure,
              alteration, loss or misuse.
            </p>
            <p className="mt-3">These measures may include:</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Restricted access to enquiry records.</li>
              <li>Secure hosting and database infrastructure.</li>
              <li>Appropriate website security measures.</li>
              <li>Spam and automated submission protection.</li>
              <li>Access controls for authorised personnel.</li>
            </ul>
            <p className="mt-3">
              However, no method of online transmission or electronic storage can
              be guaranteed to be completely secure.
            </p>
          </section>

          {/* 6. Data Retention */}
          <section id="data-retention" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              6. Data Retention
            </h2>
            <p className="mt-3">
              We retain personal information only for as long as reasonably
              necessary to:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Respond to your enquiry.</li>
              <li>Provide the requested service.</li>
              <li>Maintain relevant business and client records.</li>
              <li>
                Meet applicable legal, tax, accounting and regulatory
                obligations.
              </li>
              <li>Resolve disputes and enforce our legal rights.</li>
            </ul>
            <p className="mt-3">
              Once information is no longer required for these purposes, it will
              be deleted or securely disposed of, subject to applicable legal
              retention requirements.
            </p>
          </section>

          {/* 7. Your Privacy Rights */}
          <section id="privacy-rights" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              7. Your Privacy Rights
            </h2>
            <p className="mt-3">
              Subject to applicable laws, you may have the right to:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                Request information about the personal data we process.
              </li>
              <li>
                Request correction of inaccurate or incomplete information.
              </li>
              <li>
                Request deletion of personal information where legally
                permissible.
              </li>
              <li>Withdraw consent where processing is based on consent.</li>
              <li>
                Raise concerns or submit a grievance regarding the handling of
                your personal information.
              </li>
              <li>
                Exercise other rights available under applicable data protection
                laws.
              </li>
            </ul>
            <p className="mt-3">
              To exercise these rights, please contact us using the details
              provided in the{" "}
              <a
                href="#contact-grievance"
                className="font-semibold text-[#159447] hover:underline"
              >
                Contact and Grievance Redressal
              </a>{" "}
              section below.
            </p>
            <p className="mt-3">
              We may request reasonable information to verify your identity
              before processing a request.
            </p>
          </section>

          {/* 8. Third-Party Websites and Services */}
          <section id="third-party" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              8. Third-Party Websites and Services
            </h2>
            <p className="mt-3">
              Our website may contain links to third-party websites, government
              portals or external services for your convenience.
            </p>
            <p className="mt-3">
              Your Tax Guide does not control the privacy practices, security or
              content of these external websites. We encourage visitors to review
              the privacy policies of third-party websites before sharing personal
              information with them.
            </p>
          </section>

          {/* 9. Children's Privacy */}
          <section id="childrens-privacy" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              9. Children&apos;s Privacy
            </h2>
            <p className="mt-3">
              Our website and services are intended for individuals and
              businesses seeking tax, financial and compliance assistance.
            </p>
            <p className="mt-3">
              We do not knowingly collect personal information from children in
              violation of applicable laws. If we become aware that such
              information has been collected improperly, we will take appropriate
              steps to address it.
            </p>
          </section>

          {/* 10. Changes to This Privacy Policy */}
          <section id="changes" className="scroll-mt-24">
            <h2 className="text-xl font-bold text-[#082F66]">
              10. Changes to This Privacy Policy
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time to reflect
              changes in our business practices, website functionality,
              technology or applicable laws.
            </p>
            <p className="mt-3">
              Any updates will be published on this page with a revised
              &ldquo;Last Updated&rdquo; date. We encourage visitors to review
              this page periodically.
            </p>
          </section>

          {/* 11. Contact and Grievance Redressal */}
          <section
            id="contact-grievance"
            className="scroll-mt-24 rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-[#082F66]">
              11. Contact and Grievance Redressal
            </h2>
            <p className="mt-3">
              If you have questions, concerns, complaints or requests relating to
              this Privacy Policy or the handling of your personal information,
              you can contact us:
            </p>

            <div className="mt-4 space-y-1.5 text-sm">
              <p className="font-bold text-[#082F66]">Your Tax Guide</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:connect@yourtaxguide.co.in?subject=Privacy%20Policy%20%E2%80%93%20Data%20Request"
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

            <p className="mt-4 text-sm">
              Please mention &ldquo;Privacy Policy &ndash; Data Request&rdquo;
              in the subject line of your email so that your request can be
              identified and addressed appropriately.
            </p>
            <p className="mt-3 text-sm">
              We will review and respond to privacy-related requests within the
              time period required under applicable laws.
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-[#dce4f0] pt-6 text-sm text-slate-600">
          <p className="font-medium text-[#082F66]">
            Thank you for trusting Your Tax Guide.
          </p>
          <p className="mt-1 text-xs font-semibold tracking-wide text-[#159447]">
            Your Tax Guide &ndash; Tax &amp; Finance Made Simple.
          </p>
        </div>
      </article>
    </>
  );
}
