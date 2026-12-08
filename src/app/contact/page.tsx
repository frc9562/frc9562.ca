import { MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/shared/ContactForm";
import { IconTile, Kicker } from "@/components/shared/Cta";
import { PageHero } from "@/components/shared/PageHero";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Royal Robotics, FRC Team 9562, at Bishop Reding Secondary School.",
};

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1822.2404075311854!2d-79.86464636553133!3d43.530983334466455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b6ee2aa8f8e1b%3A0x5d524230a0b2a9e2!2sBishop%20P.%20F.%20Reding%20Catholic%20Secondary%20School!5e0!3m2!1sen!2sus!4v1747337052844!5m2!1sen!2sus";

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title={
          <>
            Write to
            <br />
            <em className="text-red">the team.</em>
          </>
        }
        lead="Competitions, sponsorship or joining: we'd love to hear from you."
      />

      <section className="bg-ink">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-6 pb-24 md:px-12 md:pb-32 lg:grid-cols-12 lg:px-20">
          <div className="space-y-3 lg:col-span-4">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-5 rounded-2xl border border-line bg-ink-2 p-6 transition-colors duration-300 hover:border-bone/30"
            >
              <IconTile icon={Phone} className="border-red/40 bg-red/15 text-red" />
              <span>
                <span className="kicker block text-stone">School line</span>
                <span className="mt-1 block text-xl font-semibold tracking-tight">{contact.phone}</span>
              </span>
            </a>
            <div className="flex items-center gap-5 rounded-2xl border border-line bg-ink-2 p-6">
              <IconTile icon={MapPin} />
              <address className="not-italic">
                <span className="kicker block text-stone">Visit the lab</span>
                <span className="mt-1 block font-semibold tracking-tight">{contact.address}</span>
              </address>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="rounded-2xl border border-line bg-ink-2 p-6 md:p-10">
              <Kicker>Send a message</Kicker>
              <div className="mt-10">
                <ContactForm variant="contact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Map" className="bg-ink px-6 pb-24 md:px-12 lg:px-20">
        <iframe
          src={MAP_SRC}
          title={`Map to ${contact.school}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mx-auto block h-[26rem] w-full max-w-[90rem] rounded-2xl border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
        />
      </section>
    </>
  );
}
