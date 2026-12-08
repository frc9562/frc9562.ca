"use client";

import { useEffect, useRef, useState } from "react";
import { setScrollLocked } from "@/components/motion/SmoothScroll";

/** Scroll lock, Esc to close, and focus in/out for full-screen panels. */
export function useOverlay(open: boolean, onClose: () => void) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
      previous?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return closeRef;
}

/** True after hydration; gate portals with it so server and client markup match. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
