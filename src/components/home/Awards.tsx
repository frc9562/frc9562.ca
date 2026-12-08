import { Trophy } from "lucide-react";
import { MaskLines } from "@/components/motion/MaskLines";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { Kicker } from "@/components/shared/Cta";
import { awards } from "@/content/site";

export function Awards() {
  return (
    <section id="awards" className="bg-ink">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-28 md:px-12 md:py-36 lg:grid-cols-12 lg:px-20">
        <div className="lg:col-span-6">
          <Kicker>Achievements</Kicker>
          <MaskLines className="type-display mt-8 text-display-lg">
            Recognised
            <br />
            <em className="text-red">for the work.</em>
          </MaskLines>
          <Reveal as="ul" className="mt-12 border-t border-line">
            {awards.map((a) => (
              <li key={`${a.event}-${a.award}`} data-reveal className="group flex items-center gap-4 border-b border-line py-5">
                <Trophy aria-hidden strokeWidth={1.6} className="size-5 shrink-0 text-red" />
                <span className="text-xl font-semibold tracking-tight transition-transform duration-700 group-hover:translate-x-1">
                  {a.award}
                </span>
                <span className="kicker ml-auto text-stone">{a.event}</span>
                <span className="kicker w-10 text-right text-bone">{a.year}</span>
              </li>
            ))}
          </Reveal>
        </div>
        <ParallaxImage
          src="/images/home-page/industrial-design-award.jpg"
          alt="The whole Royal Robotics team on stage at Humber with the Industrial Design Award"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3] lg:col-span-6 lg:aspect-auto"
        />
      </div>
    </section>
  );
}
