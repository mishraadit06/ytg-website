import { describe, expect, it } from "vitest";
import { servicePricingList } from "../config/pricing";
import { blogArticles } from "../data/blog";
import { servicesData } from "../data/services";

describe("SEO & internal linking integrity", () => {
  it("contains all 7 expected service pages with unique slugs and SEO metadata", () => {
    expect(servicesData).toHaveLength(7);
    const slugs = new Set(servicesData.map((s) => s.slug));
    expect(slugs.size).toBe(7);

    for (const service of servicesData) {
      expect(service.seoTitle.length).toBeGreaterThan(20);
      expect(service.seoDescription.length).toBeGreaterThan(50);
    }
  });

  it("ensures all service relatedSlugs and relatedBlogSlugs resolve cleanly", () => {
    const serviceSlugs = new Set(servicesData.map((s) => s.slug));
    const blogSlugs = new Set(blogArticles.map((b) => b.slug));

    for (const service of servicesData) {
      for (const rel of service.relatedSlugs) {
        expect(serviceSlugs.has(rel)).toBe(true);
      }
      expect(service.relatedBlogSlugs.length).toBeGreaterThan(0);
      for (const blogSlug of service.relatedBlogSlugs) {
        expect(blogSlugs.has(blogSlug)).toBe(true);
      }
    }
  });

  it("ensures all blog articles link to a valid service", () => {
    const serviceSlugs = new Set(servicesData.map((s) => s.slug));
    for (const article of blogArticles) {
      expect(serviceSlugs.has(article.relatedServiceSlug)).toBe(true);
    }
  });

  it("ensures all 8 pricing entries link to valid service pages", () => {
    expect(servicePricingList).toHaveLength(8);
    const serviceSlugs = new Set(servicesData.map((s) => s.slug));
    for (const item of servicePricingList) {
      expect(serviceSlugs.has(item.serviceSlug)).toBe(true);
      expect(item.priceLabel).toContain("₹");
    }
  });
});
