import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Terms of Use | ${siteConfig.name}`,
  description:
    "Editable Terms of Use covering website use, scope of engagement, fees, client document responsibility, and limitations.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <strong>Draft Notice:</strong> These Terms of Use are an editable draft
        and must be reviewed by the business owner / legal advisor before
        publishing.
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-[#082F66]">
        Terms of Use
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-[#082F66]">1. Website Use</h2>
          <p className="mt-2">
            By accessing {siteConfig.domain}, you agree to use this website for
            lawful enquiry and informational purposes only and not to attempt
            automated scraping, spam submissions, or unauthorised access.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            2. Scope of Engagement &amp; Quotes
          </h2>
          <p className="mt-2">
            Service scope, deliverables, and professional consultancy fees are
            confirmed individually with each client after reviewing their
            specific requirement. Statutory or government portal fees (where
            applicable) are separate from professional consultancy charges.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            3. Client Document Responsibility
          </h2>
          <p className="mt-2">
            Clients are responsible for the accuracy, completeness, and
            authenticity of all financial records, invoices, and declarations
            shared during an engagement.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            4. Limitation of Liability
          </h2>
          <p className="mt-2">
            {siteConfig.name} shall not be liable for delays, penalties, or
            adverse actions arising from incomplete or inaccurate client
            information, delayed document submission, or statutory portal outages
            beyond our reasonable control.
          </p>
        </section>
      </div>
    </article>
  );
}
