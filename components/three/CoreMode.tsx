"use client";

import { useEffect } from "react";
import { setStore, type CoreMode as Mode } from "@/lib/store";

/** Sets how the shared Core behaves on the current page. */
export function CoreMode({ mode }: { mode: Mode }) {
  useEffect(() => {
    setStore({ mode, chapter: 0 });
    return () => setStore({ mode: "page", chapter: 0 });
  }, [mode]);
  return null;
}
