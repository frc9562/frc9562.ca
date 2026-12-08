import { MaskLines } from "@/components/motion/MaskLines";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { Kicker } from "@/components/shared/Cta";
import { robots } from "@/content/site";

function Caption({ name, meta }: { name: string; meta: string }) {
  return (
    <figcaption className="mt-4 flex items-baseline justify-between gap-6">
      <p className="text-xl font-semibold tracking-tight transition-transform duration-700 group-hover:translate-x-1">
        {name}
      </p>
      <p className="kicker text-stone">{meta}</p>
    </figcaption>
  );
}

export function Robots() {
  const [featured, second] = robots;
  return (
    <section id="robots" className="bg-ink">
      <div className="mx-auto max-w-[90rem] px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <Kicker>Our robots</Kicker>
        <MaskLines className="type-display mt-8 text-display-lg">
          Machines we&apos;re
          <br />
          <em className="text-red">proud of.</em>
        </MaskLines>

        <Reveal className="mt-16 grid gap-x-4 gap-y-12 md:mt-20 md:grid-cols-12">
          <figure data-reveal className="group md:col-span-7">
            <ParallaxImage
              src={featured.image}
              alt={featured.alt}
              sizes="(min-width: 768px) 58vw, 100vw"
              className="aspect-[4/5]"
              imgClassName="transition-transform duration-1000 ease-[var(--ease-expo)] group-hover:scale-[1.02]"
            />
            <Caption name={featured.name} meta={`${featured.season} · ${featured.year}`} />
          </figure>

          <figure data-reveal className="group md:col-span-5 md:mt-32">
            <ParallaxImage
              src={second.image}
              alt={second.alt}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5]"
              imgClassName="transition-transform duration-1000 ease-[var(--ease-expo)] group-hover:scale-[1.02]"
            />
            <Caption name={second.name} meta={`${second.season} · ${second.year}`} />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
