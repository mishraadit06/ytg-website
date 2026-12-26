import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Privacy Policy | ${siteConfig.name}`,
  description:
    "Privacy Policy for Your Tax Guide explaining how enquiry data is collected, used, stored, and protected.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <strong>Draft Notice:</strong> This Privacy Policy is an editable draft
        prepared for launch setup and must be reviewed by the business owner /
        legal advisor before publishing to production.
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-[#082F66]">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Effective Date: To be confirmed prior to launch &bull; {siteConfig.name}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit an enquiry through {siteConfig.name} (
            {siteConfig.domain}), we collect only the details you provide: your
            full name, mobile number, email address, selected service, optional
            entity type, preferred contact method, and a brief description of your
            requirement.
          </p>
          <p className="mt-2">
            We ask that you <strong>do not</strong> upload or enter sensitive
            identity or financial documents (such as PAN, Aadhaar, bank
            statements, tax returns, passwords, or OTPs) into the public enquiry
            form.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            2. How We Use Your Information
          </h2>
          <p className="mt-2">
            We use your enquiry details solely to review your request, contact you
            regarding the requested consultancy service, and maintain internal
            records of client enquiries. We do not sell or rent your personal
            information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            3. Third-Party Service Providers
          </h2>
          <p className="mt-2">
            Enquiry submissions may be processed through managed hosting,
            PostgreSQL database infrastructure, transactional email delivery
            services, and spam-protection tools (such as Cloudflare Turnstile).
            Optional website analytics (such as Google Analytics 4) are loaded
            only when configured and consented, and never receive form contents,
            phone numbers, or email addresses.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            4. Data Retention &amp; Deletion Requests
          </h2>
          <p className="mt-2">
            Enquiry records are retained only for as long as reasonably necessary
            to respond to your request and meet applicable record-keeping
            requirements. To request access, correction, or deletion of your
            enquiry data, contact us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-[#159447] hover:underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
