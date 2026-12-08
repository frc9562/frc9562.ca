"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { MaskLines } from "@/components/motion/MaskLines";
import { Cta, Kicker } from "@/components/shared/Cta";
import { MQ } from "@/lib/motion";

export function MomentCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        tl.fromTo(
          ".cta-numeral",
          { xPercent: 10, yPercent: 20 },
          { xPercent: 0, yPercent: -10, ease: "none", duration: 1 },
          0,
        )
          .fromTo(".cta-numeral", { autoAlpha: 0 }, { autoAlpha: 1, ease: "none", duration: 0.35 }, 0)
          .to(".cta-numeral", { autoAlpha: 0.3, ease: "none", duration: 0.3 }, 0.7);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-[75vh] items-center overflow-hidden bg-ink">
      <span
        aria-hidden
        className="cta-numeral type-display pointer-events-none absolute -right-[4vw] -bottom-[12vw] text-[34vw] leading-none text-bone/[0.05] select-none"
      >
        9562
      </span>

      <div className="relative mx-auto w-full max-w-[90rem] px-6 py-28 md:px-12 lg:px-20">
        <Kicker>Get involved</Kicker>
        <MaskLines className="type-display mt-10 text-display-xl">
          Build the
          <br />
          future
          <br />
          <em className="text-red">with us.</em>
        </MaskLines>
        <div className="mt-14 flex flex-wrap items-center gap-8">
          <Cta href="/donate">
            Support the team
          </Cta>
          <Cta href="/mentor" variant="text">
            Become a mentor
          </Cta>
        </div>
      </div>
    </section>
  );
}
