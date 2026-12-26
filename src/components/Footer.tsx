"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { trackConversionEvent } from "@/lib/analytics";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#dce4f0] bg-[#082F66] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg bg-white/95 p-2.5">
              <Image
                src="/images/logo-256.png"
                alt={`${siteConfig.name} logo`}
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
              <div className="leading-tight">
                <span className="block text-base font-bold text-[#082F66]">
                  {siteConfig.name}
                </span>
                <span className="block text-[10px] font-semibold tracking-wider text-[#159447]">
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-200">
              Private tax, accounting, and business-compliance consultancy serving
              individuals, freelancers, startups, and businesses.
            </p>
            <p className="rounded-lg border border-white/15 bg-white/5 p-3 text-xs leading-relaxed text-slate-200">
              {siteConfig.privateConsultancyNotice}
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#7be0a2]">
              Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick & Legal Links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#7be0a2]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#7be0a2]">
              Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {siteConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#7be0a2]">
              Contact &amp; Location
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7be0a2]" />
                <span>
                  {siteConfig.serviceArea.label}
                  <span className="mt-0.5 block text-xs text-slate-300">
                    Serving clients Pan-India online
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7be0a2]" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={() =>
                    trackConversionEvent("email_click", { location: "footer" })
                  }
                  className="break-all hover:text-white hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>

              {siteConfig.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7be0a2]" />
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    onClick={() =>
                      trackConversionEvent("click_to_call", { location: "footer" })
                    }
                    className="hover:text-white hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
              )}

              {siteConfig.whatsappNumber && (
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7be0a2]" />
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent("whatsapp_click", { location: "footer" })
                    }
                    className="hover:text-white hover:underline"
                  >
                    WhatsApp Support
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-6">
              <Link
                href="/contact/"
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#159447] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#107638]"
              >
                Submit an Enquiry
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>Private Tax &amp; Compliance Consultancy &bull; {siteConfig.serviceArea.label}</p>
        </div>
      </div>
    </footer>
  );
}
