import { Check } from "lucide-react";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/shared/ContactForm";
import { IconTile, Kicker } from "@/components/shared/Cta";
import { PageHero } from "@/components/shared/PageHero";
import { mentorReasons } from "@/content/site";

export const metadata: Metadata = {
  title: "Become a Mentor",
  description: "Share your expertise with FRC Team 9562 and inspire the next generation of STEM leaders.",
};

const requirements = [
  "18 years or older",
  "Experience in STEM, business or education",
  "Happy to guide high school students",
  "Excited about robotics and FIRST",
  "Able to pass a background check",
];

export default function MentorPage() {
  return (
    <>
      <PageHero
        kicker="Mentorship"
        title={
          <>
            Become
            <br />
            <em className="text-red">a mentor.</em>
          </>
        }
        lead="Share what you know and help students build award-winning robots."
      />

      <section className="bg-ink">
        <div className="mx-auto grid max-w-[90rem] gap-16 px-6 pb-28 md:px-12 md:pb-36 lg:grid-cols-12 lg:px-20">
          <div className="lg:col-span-5">
            <Kicker>Why mentor</Kicker>
            <Reveal as="ul" className="mt-8 space-y-3">
              {mentorReasons.map((r) => (
                <li key={r.title} data-reveal className="flex gap-5 rounded-2xl border border-line bg-ink-2 p-5">
                  <IconTile icon={r.icon} />
                  <div>
                    <h2 className="font-semibold tracking-tight">{r.title}</h2>
                    <p className="mt-1 text-sm text-stone">{r.body}</p>
                  </div>
                </li>
              ))}
            </Reveal>

            <Kicker className="mt-14">
              Requirements
            </Kicker>
            <ul className="mt-6 space-y-3">
              {requirements.map((r) => (
                <li key={r} className="flex items-center gap-3 text-bone/90">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-red/15 text-red">
                    <Check aria-hidden strokeWidth={2.2} className="size-3.5" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-2xl border border-line bg-ink-2 p-6 md:p-10">
              <Kicker>Application</Kicker>
              <h2 className="type-display mt-6 mb-12 text-display-sm">
                Tell us about <em className="text-red">yourself.</em>
              </h2>
              <ContactForm variant="mentor" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
