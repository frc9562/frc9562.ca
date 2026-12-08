import type { ReactNode } from "react";
import { MaskLines } from "@/components/motion/MaskLines";

type Props = { kicker: string; title: ReactNode; lead?: ReactNode; aside?: ReactNode };

/** Inner-page opening: label, big headline, one short line. */
export function PageHero({ kicker, title, lead, aside }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="relative mx-auto max-w-[90rem] px-6 pt-40 pb-20 md:px-12 md:pt-52 md:pb-28 lg:px-20">
        <div className="flex items-center justify-between gap-6 border-b border-line pb-6">
          <p className="kicker text-stone">{kicker}</p>
          <p className="kicker hidden text-stone md:block">Royal Robotics · 9562</p>
        </div>
        <div className="mt-16 grid gap-12 md:grid-cols-12 md:items-end">
          <MaskLines as="h1" immediate className="type-display text-display-xl md:col-span-8">
            {title}
          </MaskLines>
          {(lead || aside) && (
            <div className="md:col-span-4">
              {lead && <p className="text-lg leading-relaxed text-stone">{lead}</p>}
              {aside && <div className="mt-8">{aside}</div>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
