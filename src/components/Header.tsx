"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { trackConversionEvent } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const assistanceHref = pathname === "/" ? "#enquiry-section" : "/contact/";

  return (
    <header className="sticky top-0 z-40 border-b border-[#dce4f0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-[#159447]"
          aria-label={`${siteConfig.name} Home`}
        >
          <Image
            src="/images/logo-256.png"
            alt={`${siteConfig.name} — ${siteConfig.tagline} logo`}
            width={48}
            height={48}
            priority
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
          />
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#082F66] sm:text-lg">
              {siteConfig.name}
            </span>
            <span className="block text-[10px] font-semibold tracking-wider text-[#159447]">
              {siteConfig.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-[#eef3f9] text-[#082F66]"
                : "text-slate-700 hover:bg-slate-50 hover:text-[#082F66]"
            }`}
          >
            Home
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith("/services")
                  ? "bg-[#eef3f9] text-[#082F66]"
                  : "text-slate-700 hover:bg-slate-50 hover:text-[#082F66]"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-xl border border-[#dce4f0] bg-white p-2 shadow-lg">
                <Link
                  href="/services/"
                  className="mb-1 block rounded-lg px-3 py-2 text-sm font-semibold text-[#082F66] hover:bg-[#eef3f9]"
                >
                  All Services Overview
                </Link>
                <div className="my-1 border-t border-slate-100" />
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}/`}
                    className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-[#eef3f9] hover:text-[#082F66]"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname.startsWith("/about")
                ? "bg-[#eef3f9] text-[#082F66]"
                : "text-slate-700 hover:bg-slate-50 hover:text-[#082F66]"
            }`}
          >
            About
          </Link>

          <Link
            href="/blog/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname.startsWith("/blog")
                ? "bg-[#eef3f9] text-[#082F66]"
                : "text-slate-700 hover:bg-slate-50 hover:text-[#082F66]"
            }`}
          >
            Blog
          </Link>
          <Link
            href="/contact/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname.startsWith("/contact")
                ? "bg-[#eef3f9] text-[#082F66]"
                : "text-slate-700 hover:bg-slate-50 hover:text-[#082F66]"
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={assistanceHref}
            onClick={() =>
              trackConversionEvent("service_cta_click", {
                location: "header",
                label: "Get Assistance",
              })
            }
            className="hidden rounded-lg bg-[#159447] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#107638] sm:inline-flex"
          >
            Get Assistance
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#082F66] hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#dce4f0] bg-white px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname === "/"
                  ? "bg-[#eef3f9] text-[#082F66]"
                  : "text-[#082F66] hover:bg-[#eef3f9]"
              }`}
            >
              Home
            </Link>
            <div className="rounded-lg bg-[#f6f8fb] p-2">
              <Link
                href="/services/"
                className="block rounded-md px-2 py-1.5 text-sm font-semibold text-[#082F66]"
              >
                Services
              </Link>
              <div className="mt-1 grid grid-cols-1 gap-0.5 pl-2">
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}/`}
                    className="rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-white hover:text-[#082F66]"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/about/"
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname.startsWith("/about")
                  ? "bg-[#eef3f9] text-[#082F66]"
                  : "text-[#082F66] hover:bg-[#eef3f9]"
              }`}
            >
              About
            </Link>
            <Link
              href="/blog/"
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname.startsWith("/blog")
                  ? "bg-[#eef3f9] text-[#082F66]"
                  : "text-[#082F66] hover:bg-[#eef3f9]"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/contact/"
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname.startsWith("/contact")
                  ? "bg-[#eef3f9] text-[#082F66]"
                  : "text-[#082F66] hover:bg-[#eef3f9]"
              }`}
            >
              Contact
            </Link>
            <Link
              href={assistanceHref}
              onClick={() => {
                setMobileOpen(false);
                trackConversionEvent("service_cta_click", {
                  location: "mobile_header",
                  label: "Get Assistance",
                });
              }}
              className="mt-2 rounded-lg bg-[#159447] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#107638]"
            >
              Get Assistance
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
