import type { Metadata } from "next";
import { Awards } from "@/components/home/Awards";
import { Robots } from "@/components/home/Robots";
import { MaskLines } from "@/components/motion/MaskLines";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { IconTile, Kicker } from "@/components/shared/Cta";
import { Leads } from "@/components/shared/Leads";
import { PageHero } from "@/components/shared/PageHero";
import { robotSystems } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Royal Robotics' mission, student leadership, robots and awards.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About the team"
        title={
          <>
            About
            <br />
            <em className="text-red">Royal Robotics</em>
          </>
        }
        lead="We design, build and program robots, and grow a love for STEM in our community."
      />

      <section id="mission" className="bg-ink">
        <div className="mx-auto max-w-[90rem] px-6 py-24 md:px-12 md:py-32 lg:px-20">
          <div className="grid gap-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Kicker>Our mission</Kicker>
              <MaskLines className="type-display mt-8 text-display-lg">
                Push the boundaries
                <br />
                <em className="text-red">and inspire.</em>
              </MaskLines>
            </div>
            <Reveal className="space-y-5 text-lg leading-relaxed text-stone md:col-span-5">
              <p data-reveal>
                Bishop Reding&apos;s Tech Hub gives students coding, engineering and hands-on project work. FRC puts
                those skills to the test.
              </p>
              <p data-reveal className="kicker text-bone">
                Team 9562 · Rookie season 2024
              </p>
            </Reveal>
          </div>

          <ParallaxImage
            src="/images/about-us-page/mission.jpg"
            alt="Our robot on its cart in the pits at competition"
            sizes="(min-width: 1440px) 1300px, 100vw"
            className="mt-16 aspect-[16/10] md:aspect-[16/7]"
          />
        </div>
      </section>

      <Leads />

      <section id="robot-features" className="bg-ink">
        <div className="mx-auto max-w-[90rem] px-6 py-24 md:px-12 md:py-32 lg:px-20">
          <Kicker>Robot components</Kicker>
          <MaskLines className="type-display mt-8 text-display-lg">
            Inside
            <br />
            <em className="text-red">the machine.</em>
          </MaskLines>
          <Reveal as="ul" className="mt-16 grid gap-3 md:grid-cols-3">
            {robotSystems.map((r) => (
              <li key={r.id} data-reveal className="flex flex-col rounded-2xl border border-line bg-ink-2 p-7">
                <div className="flex items-center justify-between">
                  <IconTile icon={r.icon} />
                  <span className="kicker text-stone">{r.spec}</span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-3 text-stone">{r.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <Awards />

      <Robots />
    </>
  );
}
