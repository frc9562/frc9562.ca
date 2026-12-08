"use client";

import { useRef } from "react";
import { MQ } from "@/lib/motion";
import { gsap, useGSAP } from "./gsap";

/** A number that counts up once when it scrolls into view. Renders the final value without JS. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const counter = { v: 0 };
        el.textContent = "0";
        gsap.to(counter, {
          v: value,
          duration: 1.8,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.v));
          },
        });
        return () => {
          el.textContent = String(value);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
    </span>
  );
}
