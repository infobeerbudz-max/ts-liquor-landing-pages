"use client";

import Script from "next/script";
import { useEffect } from "react";

const GOOGLE_ADS_ID = "AW-921353316";
const PHONE_CLICK_LABEL = "5xZZCK6prdodEOT4qrcD";
const DIRECTIONS_CLICK_LABEL = "HK2sCNXsqdodEOT4qrcD";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function isDirectionsLink(a: HTMLAnchorElement) {
  const href = a.href || "";
  const text = (a.textContent || "").trim().toLowerCase();
  return (
    /google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl|goo\.gl\/maps/.test(href) ||
    text === "directions" ||
    text === "get directions"
  );
}

function fireConversion(label: string) {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments);
    };
  }
  window.gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` });
}

export function GoogleAdsTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        fireConversion(PHONE_CLICK_LABEL);
        return;
      }
      if (isDirectionsLink(link)) {
        fireConversion(DIRECTIONS_CLICK_LABEL);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="beforeInteractive"
      />
      <Script id="google-ads-gtag" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
    </>
  );
}
