import type { Metadata } from "next";
import { BlogExplorer } from "@/components/BlogExplorer";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { blogArticles } from "@/data/blog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Tax & Compliance Resources | ${siteConfig.name}`,
  description:
    "Educational articles and practical checklists on Income Tax Return filing, GST compliance, bookkeeping, MSME/Udyam, FSSAI, and trademarks in India.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog/` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="border-b border-[#dce4f0] bg-[#eef3f9]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#159447]">
            Knowledge Centre
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            Tax &amp; Compliance Guides
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
            Clear, educational resources to help individuals and businesses
            organise records and understand compliance workflows. Always verify
            changing statutory thresholds and due dates against official portals.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <BlogExplorer articles={blogArticles} />
      </section>
    </>
  );
}
