"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { MaskLines } from "@/components/motion/MaskLines";
import { Cta } from "@/components/shared/Cta";
import { MQ } from "@/lib/motion";

/** Full-bleed team photo with the headline on top. The photo drifts slightly as you scroll away. */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.to(".hero-photo", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-svh min-h-[40rem] overflow-hidden bg-ink">
      <div className="hero-photo absolute inset-0 will-change-transform">
        <Image
          src="/images/home-page/hero-img.jpg"
          alt="Royal Robotics team members with their robot in the pits at competition"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div aria-hidden className="absolute inset-0 bg-ink/55" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-[90rem] flex-col justify-end px-6 pb-16 md:px-12 md:pb-24 lg:px-20">
        <p className="kicker mb-8 text-bone/80">
          FIRST® Robotics Competition <span className="text-red">·</span> Team 9562
        </p>
        <MaskLines as="h1" immediate delay={0.15} className="type-display text-display-xl">
          Royal
          <br />
          <em className="text-red">Robotics</em>
        </MaskLines>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-bone/80">
          Bishop Reding students who design, build and program competition robots.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Cta href="/about">Meet the team</Cta>
          <Cta href="/donate" variant="text">
            Support our season
          </Cta>
        </div>
      </div>
    </section>
  );
}
