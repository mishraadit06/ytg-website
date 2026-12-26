"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { blogCategories, type BlogArticle } from "@/data/blog";

export function BlogExplorer({ articles }: { articles: BlogArticle[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, selectedCategory, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-[#082F66] text-white"
                  : "border border-[#dce4f0] bg-white text-slate-700 hover:bg-[#eef3f9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#159447] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#dce4f0] bg-[#f6f8fb] p-8 text-center text-sm text-slate-600">
          No articles matched your filter. Try clearing the search or selecting
          &ldquo;All&rdquo;.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#eef3f9] px-3 py-0.5 text-xs font-semibold text-[#082F66]">
                    {article.category}
                  </span>
                  <span className="text-xs text-slate-500">{article.readingTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug text-[#082F66]">
                  <Link
                    href={`/blog/${article.slug}/`}
                    className="hover:text-[#159447]"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span>
                  By {article.author} &bull; Updated {article.updatedAt}
                </span>
                <Link
                  href={`/blog/${article.slug}/`}
                  className="font-semibold text-[#159447] hover:underline"
                >
                  Read article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
