import { Github, Instagram, MapPin, Phone, Youtube } from "lucide-react";
import Link from "next/link";
import { MaskLines } from "@/components/motion/MaskLines";
import { Cta } from "@/components/shared/Cta";
import { contact, socials } from "@/content/site";

const columns = [
  {
    heading: "Team",
    links: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/about#team" },
      { label: "Awards", href: "/about#awards" },
    ],
  },
  {
    heading: "Get involved",
    links: [
      { label: "Donate", href: "/donate" },
      { label: "Mentor", href: "/mentor" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const socialIcons = { Instagram, YouTube: Youtube, GitHub: Github } as const;

// Baked in at build time from the GitHub release tag (CI passes the tag as APP_VERSION).
const rawVersion = process.env.NEXT_PUBLIC_APP_VERSION || "dev";
const isRelease = /^v?\d+\.\d+/.test(rawVersion);
const version = isRelease && !rawVersion.startsWith("v") ? `v${rawVersion}` : rawVersion;
const releaseUrl = `https://github.com/frc9562/frc9562.ca/releases/tag/${rawVersion}`;

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-ink text-bone">
      <div className="mx-auto max-w-[90rem] px-6 pt-24 pb-10 md:px-12 md:pt-32 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <MaskLines as="p" className="type-display text-display-md lg:col-span-8">
            Built by students.
            <br />
            <em className="text-red">Driven by curiosity.</em>
          </MaskLines>
          <div className="flex flex-wrap items-center gap-6 lg:col-span-4 lg:justify-end">
            <Cta href="/donate">Support the team</Cta>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-12 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.heading}>
              <p className="kicker mb-5 text-stone">{col.heading}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-line text-bone/90">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="kicker mb-5 text-stone">Visit</p>
            <address className="space-y-3 text-bone/90 not-italic">
              <p className="flex gap-3">
                <MapPin aria-hidden strokeWidth={1.6} className="mt-0.5 size-4 shrink-0 text-red" />
                {contact.address}
              </p>
              <a href={contact.phoneHref} className="flex items-center gap-3">
                <Phone aria-hidden strokeWidth={1.6} className="size-4 shrink-0 text-red" />
                <span className="link-line">{contact.phone}</span>
              </a>
            </address>
          </div>

          <div>
            <p className="kicker mb-5 text-stone">Follow</p>
            <ul className="flex gap-3">
              {socials.map((s) => {
                const Icon = socialIcons[s.label as keyof typeof socialIcons];
                return (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid size-11 place-items-center rounded-full border border-line bg-ink-2 transition-colors duration-300 hover:border-red hover:text-red"
                    >
                      <Icon strokeWidth={1.6} className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
          <p className="type-display text-[clamp(2.5rem,6vw,5rem)] leading-none">Royal Robotics</p>
          <div className="kicker flex flex-wrap gap-x-6 gap-y-2 text-stone">
            <span>FIRST® Robotics · Team 9562</span>
            <span>© {new Date().getFullYear()} BR Robotics</span>
            {isRelease ? (
              <a
                href={releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line"
              >
                {version}
              </a>
            ) : (
              <span>{version}</span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
