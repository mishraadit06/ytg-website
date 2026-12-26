import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { blogArticles, getArticleBySlug } from "@/data/blog";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: `${article.title} | ${siteConfig.name}`,
    description: article.excerpt,
    path: `/blog/${article.slug}/`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedService = getServiceBySlug(article.relatedServiceSlug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/Logo-c.png`,
      },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}/`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog/` },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${siteConfig.url}/blog/${article.slug}/`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-600">
          <Link href="/" className="hover:text-[#082F66]">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/blog/" className="hover:text-[#082F66]">
            Blog
          </Link>{" "}
          / <span className="font-semibold text-[#082F66]">{article.category}</span>
        </nav>

        <header className="mt-5 border-b border-[#dce4f0] pb-8">
          <span className="inline-block rounded-full bg-[#eef3f9] px-3 py-1 text-xs font-semibold text-[#082F66]">
            {article.category}
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#082F66] sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            {article.excerpt}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
            <span>Author / Editor: {article.author}</span>
            <span>Published: {article.publishedAt}</span>
            <span>Updated: {article.updatedAt}</span>
            <span>{article.readingTime}</span>
          </div>
        </header>

        <div className="mt-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-[#082F66]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {article.faqs && article.faqs.length > 0 && (
            <section className="rounded-2xl border border-[#dce4f0] bg-[#f6f8fb] p-6">
              <h2 className="text-lg font-bold text-[#082F66]">Quick FAQ</h2>
              <div className="mt-4 space-y-4">
                {article.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="text-sm font-bold text-[#082F66]">
                      {faq.question}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Official Sources */}
          <section className="rounded-xl border border-[#dce4f0] bg-white p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#082F66]">
              Official Sources &amp; Verification Note
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Tax, GST, TDS, FSSAI, trademark, and MSME rules change periodically.
              Verify current statutory due dates, thresholds, and notifications on
              official portals before acting:
            </p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {article.officialSources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#082F66] hover:border-[#159447] hover:text-[#159447]"
                  >
                    {src.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex items-start gap-2.5 rounded-xl bg-[#eef3f9]/70 p-4 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#082F66]" />
            <span>
              This article is for general informational purposes only and does not
              constitute formal tax or legal advice. {siteConfig.privateConsultancyNotice}
            </span>
          </div>

          {relatedService && (
            <div className="rounded-2xl bg-[#082F66] p-6 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7be0a2]">
                Related Service
              </p>
              <h2 className="mt-1 text-xl font-bold">{relatedService.title}</h2>
              <p className="mt-2 text-sm text-slate-200">
                {relatedService.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/services/${relatedService.slug}/`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#159447] px-4 py-2 text-sm font-semibold text-white hover:bg-[#107638]"
                >
                  View Service Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/contact/?service=${encodeURIComponent(relatedService.shortTitle)}`}
                  className="inline-flex items-center rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Submit an Enquiry
                </Link>
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
