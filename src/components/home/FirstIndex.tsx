"use client";

import { Check } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useState } from "react";
import { MaskLines } from "@/components/motion/MaskLines";
import { IconTile } from "@/components/shared/Cta";
import { firstTabs } from "@/content/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** About FIRST: three tabs (What is FIRST, Our goals, Community impact), as on the original site. */
export function FirstIndex() {
  const [active, setActive] = useState(0);
  const tab = firstTabs[active];

  return (
    <section id="about-first" className="bg-ink">
      <div className="mx-auto max-w-[90rem] px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <MaskLines as="h2" className="type-display text-display-lg md:col-span-8">
            FIRST Robotics
            <br />
            <em className="text-red">Competition</em>
          </MaskLines>
          <p className="text-lg text-stone md:col-span-4">
            Inspiring young people to be science and technology leaders and innovators.
          </p>
        </div>

        <div role="tablist" aria-label="About FIRST" className="mt-14 grid w-full grid-cols-3 gap-1 rounded-full border border-line bg-ink-2 p-1 sm:inline-grid sm:w-auto sm:grid-flow-col sm:auto-cols-max">
          {firstTabs.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`first-tab-${t.id}`}
                aria-selected={on}
                aria-controls="first-panel"
                onClick={() => setActive(i)}
                className={cn(
                  "relative cursor-pointer rounded-full px-1 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 sm:px-5 sm:text-sm",
                  on ? "text-white" : "text-stone hover:text-bone",
                )}
              >
                {on && (
                  <m.span
                    layoutId="first-tab-pill"
                    className="absolute inset-0 rounded-full bg-red"
                    transition={{ duration: 0.5, ease: ease.outExpo }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div
          id="first-panel"
          role="tabpanel"
          aria-labelledby={`first-tab-${tab.id}`}
          className="mt-6 grid overflow-hidden rounded-2xl border border-line bg-ink-2 md:grid-cols-2"
        >
          <AnimatePresence mode="wait">
            <m.div
              key={tab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.5, ease: ease.outExpo }}
              className="flex flex-col p-7 md:p-12"
            >
              <IconTile icon={tab.icon} size="lg" className="border-red/40 bg-red/15 text-red" />
              <h3 className="type-display mt-8 text-display-sm">{tab.title}</h3>
              <div className="mt-5 space-y-4 text-stone">
                {tab.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-10">
                {tab.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-bone">
                    <Check aria-hidden strokeWidth={2.2} className="size-4 text-red" />
                    {p}
                  </li>
                ))}
              </ul>
            </m.div>
          </AnimatePresence>
          <div className="relative min-h-72 md:min-h-[30rem]">
            <AnimatePresence initial={false}>
              <m.div
                key={tab.id}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Image src={tab.image} alt={tab.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
