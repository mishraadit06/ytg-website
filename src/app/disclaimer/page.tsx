import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Disclaimer | ${siteConfig.name}`,
  description:
    "Important disclaimer clarifying that Your Tax Guide is a private consultancy and not an official government website.",
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <strong>Draft Notice:</strong> This Disclaimer is an editable draft and
        must be reviewed by the business owner / legal advisor before publishing.
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-[#082F66]">
        Disclaimer
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            1. Private Consultancy — Not a Government Website
          </h2>
          <p className="mt-2">
            {siteConfig.privateConsultancyNotice} Any references to Income Tax,
            GST, TDS, FSSAI, Trademark, or MSME / Udyam portals are solely for
            describing compliance assistance services provided to clients.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            2. Informational Content Only
          </h2>
          <p className="mt-2">
            Articles, checklists, and service descriptions on this website are
            provided for general informational purposes only. They do not
            constitute formal legal, tax, or financial advice, nor does viewing
            this website or submitting an enquiry establish a client-advisor
            relationship until an engagement is formally confirmed.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#082F66]">
            3. Statutory Rules &amp; Outcomes
          </h2>
          <p className="mt-2">
            Tax laws, statutory thresholds, due dates, government fees, and portal
            procedures are subject to change by notifications from relevant
            authorities. Outcomes and processing timelines depend on the specific
            facts of each case, accuracy of client-supplied records, and prevailing
            law.
          </p>
        </section>
      </div>
    </article>
  );
}
