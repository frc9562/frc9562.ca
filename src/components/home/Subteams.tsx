"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MaskLines } from "@/components/motion/MaskLines";
import { Kicker } from "@/components/shared/Cta";
import { subteams } from "@/content/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Accordion of the six sub-teams. The first is open; click another to open it. */
export function Subteams() {
  const [active, setActive] = useState(0);

  return (
    <section id="subteams" className="bg-ink">
      <div className="mx-auto max-w-[90rem] px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Kicker>The sub-teams at Bishop Reding</Kicker>
            <MaskLines className="type-display mt-8 text-display-md">
              Six disciplines.
              <br />
              <em className="text-red">One robot.</em>
            </MaskLines>

            <ul className="mt-12 border-t border-line">
              {subteams.map((s, i) => {
                const on = i === active;
                const Icon = s.icon;
                return (
                  <li
                    key={s.id}
                    className={cn("border-b transition-colors duration-500", on ? "border-bone/70" : "border-line")}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={on}
                      aria-controls={`subteam-${s.id}`}
                      className="group flex w-full items-center gap-5 py-4 text-left"
                    >
                      <span
                        className={cn(
                          "flex-1 text-xl font-semibold tracking-tight transition-colors duration-300 md:text-2xl",
                          on ? "text-bone" : "text-bone/35 group-hover:text-bone/70",
                        )}
                      >
                        {s.title}
                      </span>
                      <Icon
                        aria-hidden
                        strokeWidth={1.6}
                        className={cn("size-5 transition-colors duration-300", on ? "text-red" : "text-stone-deep")}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <m.div
                          id={`subteam-${s.id}`}
                          key="body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: ease.outExpo }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">
                            <p className="max-w-md text-stone">{s.body}</p>
                            <p className="kicker mt-3 text-stone-deep">{s.tags.join(" · ")}</p>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <Link href="/contact" className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-bone">
              <span className="link-line">Ask about joining</span>
              <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="relative hidden overflow-hidden rounded-2xl border border-line lg:col-span-6 lg:block">
            <Image
              src="/images/home-page/hero-img.jpg"
              alt="Royal Robotics students with their robot at competition"
              fill
              sizes="45vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
