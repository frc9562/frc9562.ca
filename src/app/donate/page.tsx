import { CircleAlert, Receipt } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MaskLines } from "@/components/motion/MaskLines";
import { Reveal } from "@/components/motion/Reveal";
import { Cta, IconTile, Kicker } from "@/components/shared/Cta";
import { PageHero } from "@/components/shared/PageHero";
import { contact, donationTiers } from "@/content/site";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support Royal Robotics, FIRST Robotics Competition Team 9562, with a donation.",
};

const steps = [
  "Open the HCDSB SchoolCashOnline donation site.",
  "Select “Make a Donation”.",
  "Choose “Bishop Reding Secondary School”.",
  "Enter your donation amount.",
  "Add the message “DONATION FOR BR FIRST ROBOTICS TEAM 9562, YOUR COMPANY NAME”.",
];

export default function DonatePage() {
  const [featured, ...rest] = donationTiers;
  return (
    <>
      <PageHero
        kicker="Support the team"
        title={
          <>
            Fuel the
            <br />
            <em className="text-red">next robot.</em>
          </>
        }
        lead="Every sponsor gets a recognition plaque and benefits that match their tier."
        aside={
          <Cta href="#donation-tiers" variant="text">
            See the tiers
          </Cta>
        }
      />

      <section id="donation-tiers" className="scroll-mt-18 bg-ink md:scroll-mt-20">
        <div className="mx-auto max-w-[90rem] px-6 py-24 md:px-12 md:py-32 lg:px-20">
          <Kicker>Donation tiers</Kicker>
          <MaskLines className="type-display mt-8 text-display-lg">
            Every tier
            <br />
            <em className="text-red">builds something.</em>
          </MaskLines>

          <Reveal className="mt-16 grid gap-3 md:grid-cols-5">
            <div data-reveal className="tier tier-ruby rounded-2xl border p-8 md:col-span-2 md:p-10">
              <span aria-hidden className="tier-shine" />
              <p className="kicker tier-label">Top tier</p>
              <p className="type-display mt-16 text-display-sm">{featured.name}</p>
              <p className="tier-amount type-display mt-2 text-[clamp(3rem,6vw,5rem)] leading-none">
                {featured.amount}
              </p>
              <p className="mt-6 text-stone">For partners who make a whole season possible.</p>
            </div>
            <ul data-reveal className="grid grid-cols-2 gap-3 md:col-span-3">
              {rest.map((t) => (
                <li
                  key={t.name}
                  className={`tier tier-${t.name.toLowerCase()} flex flex-col justify-between rounded-2xl border p-6`}
                >
                  <span className="kicker tier-label">
                    {t.name}
                  </span>
                  <span className="tier-amount type-display mt-10 text-4xl">{t.amount}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-[90rem] gap-16 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32 lg:px-20">
          <div className="md:col-span-6">
            <Kicker>How to donate</Kicker>
            <MaskLines className="type-display mt-8 text-display-md">
              Five steps,
              <br />
              <em className="text-red">straight to the team.</em>
            </MaskLines>
            <p className="mt-6 max-w-md text-stone">Funds cover competition fees, materials, tools and technology.</p>

            <Reveal as="ol" className="mt-10 space-y-2">
              {steps.map((s, i) => (
                <li
                  key={s}
                  data-reveal
                  className="flex items-center gap-5 rounded-xl border border-line bg-ink-2 px-5 py-4"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-red/15 font-mono text-xs text-red">
                    {i + 1}
                  </span>
                  <span className="text-bone/90">{s}</span>
                </li>
              ))}
            </Reveal>
            <div className="mt-10">
              <Cta href={contact.donateUrl}>Visit the donation site</Cta>
            </div>
          </div>

          <aside className="space-y-4 md:col-span-5 md:col-start-8">
            <div className="relative aspect-[1082/656] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/donate-page/donate-example.jpg"
                alt="Example of the SchoolCashOnline donation form filled in for the team"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex gap-4 rounded-2xl border border-line bg-ink-2 p-5">
              <IconTile icon={CircleAlert} size="sm" className="border-red/40 bg-red/15 text-red" />
              <p className="text-stone">
                <span className="block font-semibold text-bone">Important</span>
                Follow the steps so the donation reaches our team.
              </p>
            </div>
            <div className="flex gap-4 rounded-2xl border border-line bg-ink-2 p-5">
              <IconTile icon={Receipt} size="sm" />
              <p className="text-stone">
                <span className="block font-semibold text-bone">Tax receipts</span>
                Sent by email after you donate.
              </p>
            </div>
            <p className="pt-4 text-stone">
              Questions?{" "}
              <Link href="/contact" className="link-line text-bone">
                Contact us
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
