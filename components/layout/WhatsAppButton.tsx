"use client";

import { useEffect, useState } from "react";
import { whatsappHref } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** Floating WhatsApp button; hides while the footer is visible. */
export function WhatsAppButton() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.05 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-cursor="Chat"
      className={cn(
        "fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_10px_40px_-10px_rgba(31,157,85,0.8)] transition-all duration-500 hover:scale-105",
        hide ? "pointer-events-none translate-y-6 opacity-0" : "opacity-100",
      )}
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
