"use client";

import { Drawer } from "@/components/ui/Drawer";
import { Placeholder } from "@/components/ui/Placeholder";

function embedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&cc_load_policy=1`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;
  return null;
}

/** Lightbox player: YouTube / Vimeo embed or MP4 with native controls (keyboard + captions). */
export function VideoLightbox({ url, title, captions, onClose }: { url: string | null; title: string; captions?: string | null; onClose: () => void }) {
  const embed = url ? embedUrl(url) : null;
  return (
    <Drawer open={!!url} onClose={onClose} title={title} side="center">
      {url && (
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
          {url === "about:blank" ? (
            <Placeholder label="[Video URL not added yet: set videoUrl in content]" />
          ) : embed ? (
            <iframe src={embed} title={title} className="h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          ) : (
            <video src={url} controls autoPlay className="h-full w-full" aria-label={title}>
              {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
            </video>
          )}
        </div>
      )}
    </Drawer>
  );
}
