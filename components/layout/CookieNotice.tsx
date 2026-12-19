"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const PLAUSIBLE = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

/** Cookie notice. Analytics (GA4 or Plausible) load only after consent. */
export function CookieNotice() {
  const [consent, setConsent] = useState<"unknown" | "yes" | "no">("unknown");
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const v = localStorage.getItem("fx-consent");
    if (v === "yes" || v === "no") setConsent(v);
  }, []);
  const decide = (v: "yes" | "no") => {
    localStorage.setItem("fx-consent", v);
    setConsent(v);
  };
  const hasAnalytics = !!(GA || PLAUSIBLE);
  return (
    <>
      {consent === "yes" && GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {consent === "yes" && PLAUSIBLE && <Script src="https://plausible.io/js/script.js" data-domain={PLAUSIBLE} strategy="afterInteractive" />}
      <AnimatePresence>
        {mounted && hasAnalytics && consent === "unknown" && (
          <motion.div
            role="region"
            aria-label="Cookie notice"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="glass fixed bottom-5 left-5 z-[45] max-w-md rounded-[20px] border border-[var(--line)] p-5 pr-6 text-[14px]"
          >
            <p className="text-[var(--muted)]">
              We use privacy-friendly analytics to improve this site, only if you agree. See our <Link href="/privacy" className="underline">privacy policy</Link>.
            </p>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => decide("yes")} className="min-h-11 rounded-full bg-[var(--accent-strong)] px-5 text-white">Accept</button>
              <button type="button" onClick={() => decide("no")} className="min-h-11 rounded-full border border-[var(--line-strong)] px-5">Decline</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
