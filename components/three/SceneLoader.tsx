"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePrefs } from "@/components/layout/Providers";
import { setStore } from "@/lib/store";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGL2RenderingContext && c.getContext("webgl2")) || !!c.getContext("webgl");
  } catch {
    return false;
  }
}

/** Lazy-loads the 3D bundle after first paint. Falls back to static art (reduced motion / no WebGL). */
export function SceneLoader() {
  const { reduced } = usePrefs();
  const [mount, setMount] = useState(false);

  useEffect(() => {
    if (reduced) {
      setStore({ ready: true });
      return;
    }
    if (!hasWebGL()) {
      document.documentElement.classList.add("no-webgl");
      setStore({ ready: true });
      return;
    }
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const id = ric ? ric(() => setMount(true), { timeout: 900 }) : window.setTimeout(() => setMount(true), 300);
    return () => {
      if (!ric) clearTimeout(id);
    };
  }, [reduced]);

  if (reduced || !mount) return null;
  return <Scene />;
}
