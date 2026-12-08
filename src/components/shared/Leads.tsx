"use client";

import { CalendarDays, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { MaskLines } from "@/components/motion/MaskLines";
import { Reveal } from "@/components/motion/Reveal";
import { Kicker } from "@/components/shared/Cta";
import { useMounted, useOverlay } from "@/components/shared/useOverlay";
import { type Lead, leads } from "@/content/site";
import { ease } from "@/lib/motion";

/** Portrait grid; a portrait morphs into a profile panel (Motion layoutId). */
export function Leads() {
  const [active, setActive] = useState<Lead | null>(null);
  const close = useCallback(() => setActive(null), []);
  const closeRef = useOverlay(active !== null, close);
  const mounted = useMounted();

  return (
    <section id="team" className="bg-ink">
      <div className="mx-auto max-w-[90rem] px-6 py-28 md:px-12 md:py-40 lg:px-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Kicker className="text-stone">
              Leadership
            </Kicker>
            <MaskLines className="type-display mt-8 text-display-lg">
              The people
              <br />
              <em className="text-red">behind the robot.</em>
            </MaskLines>
          </div>
          <p className="text-stone md:col-span-4">Tap a portrait to learn more.</p>
        </div>

        <Reveal
          as="ul"
          className="mt-20 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-28 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-6"
        >
          {leads.map((lead, i) => (
            <li key={lead.id} data-reveal className={i % 2 === 1 ? "lg:translate-y-16" : undefined}>
              <button
                type="button"
                onClick={() => setActive(lead)}
                aria-haspopup="dialog"
                className="group block w-full text-left"
              >
                <m.div layoutId={`lead-${lead.id}`} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-3">
                  <Image
                    src={lead.image}
                    alt={lead.name}
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 48vw"
                    className="object-cover transition-transform duration-1000 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                  />
                </m.div>
                <p className="mt-4 text-lg font-semibold tracking-tight transition-transform duration-700 group-hover:translate-x-1">
                  {lead.name}
                </p>
                <p className="kicker mt-2 text-stone">{lead.role}</p>
              </button>
            </li>
          ))}
        </Reveal>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {active && (
              <>
                <m.div
                  key="backdrop"
                  className="fixed inset-0 z-[60] bg-ink/85 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={close}
                />
                <div className="pointer-events-none fixed inset-0 z-[61] grid place-items-center p-4 md:p-10">
                  <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={`lead-name-${active.id}`}
                    className="pointer-events-auto relative grid w-full max-w-4xl items-end gap-8 md:grid-cols-2 md:gap-12"
                  >
                    <m.div
                      layoutId={`lead-${active.id}`}
                      className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-ink-3 md:max-w-none"
                      transition={{ duration: 0.8, ease: ease.outExpo }}
                    >
                      <Image
                        src={active.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 420px, 80vw"
                        className="object-cover"
                      />
                    </m.div>
                    <m.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.8, ease: ease.outExpo } }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      className="pb-2"
                    >
                      <p className="kicker text-red">Team lead</p>
                      <h3 id={`lead-name-${active.id}`} className="type-display mt-4 text-display-md">
                        {active.name}
                      </h3>
                      <p className="mt-6 text-lg text-bone/80">{active.role}</p>
                      <p className="mt-8 flex items-center gap-3 border-t border-line pt-6 text-stone">
                        <CalendarDays aria-hidden strokeWidth={1.6} className="size-5 text-red" />
                        Joined in {active.joinSeason}
                      </p>
                    </m.div>
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={close}
                      className="kicker absolute -top-10 right-0 text-bone/70 transition-colors hover:text-bone"
                    >
                      <span className="flex items-center gap-2">
                        Close <X aria-hidden className="size-4" />
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
