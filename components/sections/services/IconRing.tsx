import { services } from "@/content/services";
import { Icon } from "@/components/ui/Icon";
import { CoreStatic } from "@/components/three/CoreStatic";

/** A slowly rotating ring of service icons around the Core. */
export function IconRing() {
  const n = services.length;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
      <div className="absolute inset-[8%] rounded-full border border-[var(--line)]" />
      <div className="absolute inset-[22%] rounded-full border border-dashed border-[var(--line)]" />
      <CoreStatic always className="absolute inset-[28%] animate-[float-y_6s_ease-in-out_infinite]" />
      <div className="absolute inset-0" style={{ animation: "spin-slow 60s linear infinite" }}>
        {services.map((s, i) => {
          const a = (i / n) * Math.PI * 2;
          return (
            <span
              key={s.slug}
              className="glass absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--accent-2)]"
              style={{ left: `${50 + Math.cos(a) * 42}%`, top: `${50 + Math.sin(a) * 42}%` }}
            >
              <span style={{ animation: "spin-slow 60s linear infinite reverse" }} className="flex"><Icon name={s.icon} className="h-[18px] w-[18px]" /></span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
