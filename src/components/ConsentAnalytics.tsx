"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const CONSENT_STORAGE_KEY = "ytg_analytics_consent";

export function ConsentAnalytics({ measurementId }: { measurementId?: string }) {
  const [consent, setConsent] = useState<"granted" | "denied" | "unset">("unset");

  useEffect(() => {
    if (!measurementId) return;
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "granted" || saved === "denied") {
      setConsent(saved);
    }
  }, [measurementId]);

  if (!measurementId) {
    return null;
  }

  const handleChoice = (choice: "granted" | "denied") => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    setConsent(choice);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ytg-ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${measurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === "unset" && (
        <aside
          aria-label="Analytics cookie preference"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-xl border border-[#dce4f0] bg-white p-4 shadow-lg sm:left-auto"
        >
          <p className="text-xs leading-relaxed text-slate-700">
            We use optional analytics cookies only with your consent to understand site
            traffic. No form contents or personal tax details are sent to analytics.
          </p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="rounded-lg bg-[#159447] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#107638]"
            >
              Accept Analytics
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
