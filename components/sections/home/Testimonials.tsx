"use client";

import { useState } from "react";
import { testimonials } from "@/content/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaOr } from "@/components/ui/Placeholder";
import { VideoLightbox } from "@/components/sections/VideoLightbox";

/** Only real testimonials from content. The section is hidden when there are none. */
export function Testimonials() {
  const [video, setVideo] = useState<string | null>(null);
  if (!testimonials.length) return null;
  return (
    <section className="container-x section-y">
      <SectionHeader eyebrow="Testimonials" title="In their words." />
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="card flex flex-col justify-between gap-6 p-6">
            {t.videoUrl && (
              <button type="button" onClick={() => setVideo(t.videoUrl)} data-cursor="Play" className="relative aspect-video overflow-hidden rounded-xl" aria-label={`Play video testimonial from ${t.name}`}>
                <MediaOr src={t.poster} alt="" label="[Video poster]" />
              </button>
            )}
            <blockquote className="text-[18px] leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="text-[14px] text-[var(--muted)]"><span className="text-[var(--text)]">{t.name}</span> · {t.role}</figcaption>
          </figure>
        ))}
      </div>
      <VideoLightbox url={video} title="Video testimonial" onClose={() => setVideo(null)} />
    </section>
  );
}
