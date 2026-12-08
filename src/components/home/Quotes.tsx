"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useState } from "react";
import { MaskLines } from "@/components/motion/MaskLines";
import { Kicker } from "@/components/shared/Cta";
import { leads, testimonials } from "@/content/site";
import { ease } from "@/lib/motion";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/** Photo of the lead whose name matches the quote's author, if there is one. */
const leadPhoto = (name: string) => leads.find((l) => l.name === name)?.image;

/** Heading on the left, one quote on the right, arrows to move through them. */
export function Quotes() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const q = testimonials[i];
  const photo = leadPhoto(q.author);
  const go = (step: number) => {
    setDir(step);
    setI((v) => (v + step + testimonials.length) % testimonials.length);
  };

  return (
    <section aria-label="Testimonials" className="bg-ink">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-28 md:px-12 md:py-36 lg:grid-cols-12 lg:px-20">
        <div className="lg:col-span-5">
          <Kicker>In their words</Kicker>
          <MaskLines className="type-display mt-8 text-display-lg">
            Their words,
            <br />
            <em className="text-red">not ours.</em>
          </MaskLines>
        </div>

        <div className="lg:col-span-7 lg:pt-16">
          <Quote aria-hidden strokeWidth={1.6} className="size-8 text-red" />
          <div className="mt-6 min-h-[12rem] overflow-hidden md:min-h-[10rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <m.figure
                key={q.id}
                custom={dir}
                variants={{
                  in: (d: number) => ({ opacity: 0, x: 24 * d }),
                  show: { opacity: 1, x: 0 },
                  out: (d: number) => ({ opacity: 0, x: -24 * d, transition: { duration: 0.25 } }),
                }}
                initial="in"
                animate="show"
                exit="out"
                transition={{ duration: 0.6, ease: ease.outExpo }}
              >
                <blockquote className="text-2xl leading-snug font-medium tracking-tight text-bone/90 md:text-3xl">
                  {q.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  {photo ? (
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-full border border-line bg-ink-2">
                      <Image src={photo} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                  ) : (
                    <span
                      aria-hidden
                      className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-ink-2 text-sm font-semibold"
                    >
                      {initials(q.author)}
                    </span>
                  )}
                  <span>
                    <span className="block font-semibold">{q.author}</span>
                    <span className="block text-sm text-stone">{q.role} sub-team</span>
                  </span>
                </figcaption>
              </m.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous quote"
              className="grid size-12 place-items-center rounded-full border border-line bg-ink-2 transition-colors duration-300 hover:border-bone/40"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next quote"
              className="grid size-12 place-items-center rounded-full border border-line bg-ink-2 transition-colors duration-300 hover:border-bone/40"
            >
              <ArrowRight className="size-5" />
            </button>
            <span className="kicker ml-3 text-stone">
              0{i + 1} / 0{testimonials.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
