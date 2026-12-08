import Image from "next/image";
import { MaskLines } from "@/components/motion/MaskLines";
import { Reveal } from "@/components/motion/Reveal";
import { Cta, IconTile, Kicker } from "@/components/shared/Cta";
import { schoolPoints } from "@/content/site";

export function School() {
  return (
    <section id="about-school" className="bg-ink">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-6 py-28 md:grid-cols-12 md:px-12 md:py-36 lg:px-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl md:col-span-6">
          <Image
            src="/images/home-page/bishop-reding.jpg"
            alt="The front of Bishop P. F. Reding Catholic Secondary School in Milton"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <Kicker>Our school</Kicker>
          <MaskLines className="type-display mt-8 text-display-md">
            Bishop Reding
            <br />
            <em className="text-red">Secondary School</em>
          </MaskLines>
          <p className="mt-6 max-w-md text-stone">A strong academic school in Milton with a hands-on Tech Hub.</p>

          <Reveal as="ul" className="mt-10 grid grid-cols-2 gap-3">
            {schoolPoints.map((p) => (
              <li key={p.title} data-reveal className="rounded-2xl border border-line bg-ink-2 p-5">
                <IconTile icon={p.icon} size="sm" />
                <h3 className="mt-5 font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-stone">{p.body}</p>
              </li>
            ))}
          </Reveal>

          <div className="mt-10">
            <Cta href="/about" variant="outline">
              About the team
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
