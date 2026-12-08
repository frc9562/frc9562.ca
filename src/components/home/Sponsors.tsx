import Image from "next/image";
import { MaskLines } from "@/components/motion/MaskLines";
import { Reveal } from "@/components/motion/Reveal";
import { Cta, Kicker } from "@/components/shared/Cta";
import { type Sponsor, sponsorTiers } from "@/content/site";

function Logo({ s }: { s: Sponsor }) {
  const img = (
    <Image
      src={s.logo}
      alt={s.name}
      width={s.w}
      height={s.h}
      sizes="220px"
      className="max-h-20 w-auto max-w-[75%] object-contain transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
    />
  );
  const cls =
    "group flex aspect-[3/2] items-center justify-center rounded-2xl border border-line bg-ink-2 p-6 transition-colors duration-300 hover:border-bone/30";
  return s.url ? (
    <a href={s.url} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${s.name} (opens in a new tab)`}>
      {img}
    </a>
  ) : (
    <div className={cls}>{img}</div>
  );
}

export function Sponsors() {
  return (
    <section id="sponsors" className="bg-ink">
      <div className="mx-auto max-w-[90rem] px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Sponsors</Kicker>
            <MaskLines className="type-display mt-8 text-display-lg">
              With thanks to
              <br />
              <em className="text-red">our partners.</em>
            </MaskLines>
          </div>
          <Cta href="/donate">Become a sponsor</Cta>
        </div>

        <Reveal className="mt-16 space-y-10 md:mt-20">
          {sponsorTiers.map((t) => (
            <div key={t.tier} data-reveal className="grid gap-4 md:grid-cols-12">
              <p className="kicker pt-2 text-stone md:col-span-2">{t.tier}</p>
              <div className="grid grid-cols-2 gap-3 md:col-span-10 lg:grid-cols-4">
                {t.sponsors.map((s) => (
                  <Logo key={s.name} s={s} />
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
