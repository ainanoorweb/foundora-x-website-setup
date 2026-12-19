/* Shared Open Graph image markup (rendered with next/og). */
export function ogMarkup(title: string, eyebrow: string) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#07090F", color: "#F2F0EA", fontFamily: "sans-serif", position: "relative" }}>
      <div style={{ position: "absolute", right: -120, top: -80, width: 640, height: 640, borderRadius: 640, background: "radial-gradient(circle, rgba(124,92,255,0.45), rgba(124,92,255,0) 70%)" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, letterSpacing: 8, fontWeight: 700 }}>
        FOUNDORA
        <svg width="40" height="40" viewBox="0 0 48 48">
          <path d="M6 9.5 9.5 6 42 38.5 38.5 42Z" fill="#7C5CFF" />
          <path d="M38.5 6 42 9.5 27.6 23.9 24.1 20.4Z" fill="#2EE6C5" />
          <path d="M20.4 24.1 23.9 27.6 9.5 42 6 38.5Z" fill="#2EE6C5" />
        </svg>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 22, letterSpacing: 4, color: "#9AA1B5", textTransform: "uppercase" }}>{eyebrow}</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, maxWidth: 950 }}>{title}</div>
      </div>
    </div>
  );
}

