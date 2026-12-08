// All site copy and data in one place, kept out of the JSX.
// Keep it short: one idea per line, icons do the rest. No em dashes.
import {
  Award,
  CalendarClock,
  ChartNoAxesColumn,
  Code,
  Cog,
  Cpu,
  Gauge,
  Globe,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  type LucideIcon,
  Network,
  PanelBottomClose,
  Trophy,
  Users,
  Video,
  Wrench,
  Zap,
} from "lucide-react";

export const contact = {
  phone: "(905) 875-0124",
  phoneHref: "tel:+19058750124",
  address: "1120 Main St E, Milton, ON L9T 6H7",
  school: "Bishop P. F. Reding Catholic Secondary School",
  donateUrl: "https://hcdsb.schoolcashonline.com/Fee/Index",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/frc9562_hcdsb" },
  { label: "YouTube", href: "https://www.youtube.com/@frc9562_hcdsb" },
  { label: "GitHub", href: "https://github.com/frc9562" },
];

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/donate", label: "Donate" },
  { href: "/mentor", label: "Mentor" },
  { href: "/contact", label: "Contact" },
];

// "About FIRST" tabs, from the original site, trimmed.
export const firstTabs: { id: string; label: string; title: string; body: string[]; points: string[]; image: string; alt: string; icon: LucideIcon }[] = [
  {
    id: "what",
    label: "What is FIRST?",
    title: "For Inspiration and Recognition of Science and Technology",
    body: [
      "FIRST is an international youth organization that runs the FIRST Robotics Competition, FIRST LEGO League and more.",
      "Founded in 1989 by inventor Dean Kamen, it combines the excitement of sport with the rigour of science and technology.",
    ],
    points: ["Global movement", "Millions of students", "Since 1989"],
    image: "/images/home-page/about-first/what.jpg",
    alt: "Robots competing on a FIRST Robotics Competition field",
    icon: Globe,
  },
  {
    id: "goals",
    label: "Our goals",
    title: "Foster innovation",
    body: [
      "We want a place where innovation can flourish: complex engineering problems, solved under real time and resource limits.",
    ],
    points: ["Design", "Build", "Compete"],
    image: "/images/home-page/about-first/foster-ino.jpg",
    alt: "Students working on the robot together",
    icon: Lightbulb,
  },
  {
    id: "impact",
    label: "Our impact",
    title: "Skills that last",
    body: [
      "Students learn programming, mechanical design and problem solving, and build leadership, communication and time management along the way.",
      "They work with industry professionals and make lasting connections with peers who share their passion.",
    ],
    points: ["Teamwork", "Leadership", "Industry mentors"],
    image: "/images/home-page/about-first/community.jpg",
    alt: "The team together at a community event",
    icon: HeartHandshake,
  },
];

export type Subteam = { id: string; n: string; title: string; body: string; tags: string[]; icon: LucideIcon };

export const subteams: Subteam[] = [
  {
    id: "outreach",
    n: "01",
    title: "Awards & Outreach",
    body: "Secures sponsors, runs fundraising and manages the team budget.",
    tags: ["Sponsorship", "Grants", "Budget"],
    icon: Award,
  },
  {
    id: "strategy",
    n: "02",
    title: "Strategy",
    body: "Turns scouting data and match analysis into a game plan.",
    tags: ["Scouting", "Data", "Match planning"],
    icon: ChartNoAxesColumn,
  },
  {
    id: "engineering",
    n: "03",
    title: "Engineering",
    body: "Designs, machines and assembles the robot from CAD to competition.",
    tags: ["CAD", "CNC", "Fabrication"],
    icon: Cog,
  },
  {
    id: "electrical",
    n: "04",
    title: "Electrical",
    body: "Wires motors, sensors and controllers so everything talks reliably.",
    tags: ["Wiring", "Sensors", "Power"],
    icon: Zap,
  },
  {
    id: "programming",
    n: "05",
    title: "Programming",
    body: "Writes the autonomous routines, vision and driver controls.",
    tags: ["Autonomous", "Vision", "Controls"],
    icon: Code,
  },
  {
    id: "media",
    n: "06",
    title: "Media",
    body: "Runs our brand, social channels, video and this website.",
    tags: ["Brand", "Video", "Web"],
    icon: Video,
  },
];

export type Lead = { id: string; name: string; role: string; joinSeason: string; image: string };

export const leads: Lead[] = [
  { id: "emma-mancu", name: "Emma Mancu", role: "Team Captain & Business Lead", joinSeason: "Rebuilt", image: "/images/leads/emma-mancu.jpg" },
  { id: "nathan-varghese", name: "Nathan Varghese", role: "Assistant Captain & Engineering Lead", joinSeason: "Crescendo", image: "/images/leads/nathan-varghese.jpg" },
  { id: "lucas-dsouza", name: "Lucas D’Souza", role: "Assistant Captain & Programming Lead", joinSeason: "Crescendo", image: "/images/leads/lucas-dsouza.jpg" },
  { id: "jacob-tanquintic", name: "Jacob Tanquintic", role: "Electrical Lead & Assistant Strategy Lead", joinSeason: "Crescendo", image: "/images/leads/jacob-tanquintic.jpg" },
  { id: "jason-yu", name: "Jason Yu", role: "Safety Captain & Strategy Lead", joinSeason: "Crescendo", image: "/images/leads/jason-yu.jpg" },
  { id: "davin-porathoor", name: "Davin Porathoor", role: "Imagery & Media Lead", joinSeason: "Reefscape", image: "/images/leads/davin-porathoor.jpg" },
  { id: "abhimanyu-malik", name: "Abhimanyu Malik", role: "Assistant Engineering Lead", joinSeason: "Reefscape", image: "/images/leads/abhimanyu-malik.jpg" },
  { id: "daniel-pacheco", name: "Daniel Pacheco", role: "Assistant Engineering Lead", joinSeason: "Rebuilt", image: "/images/leads/daniel-pacheco.jpg" },
  { id: "elias-macero-gutierrez", name: "Elias Macero Gutierrez", role: "Assistant Programming Lead", joinSeason: "Crescendo", image: "/images/leads/elias-macero-gutierrez.jpg" },
  { id: "gordie-packer", name: "Gordie Packer", role: "Assistant Programming Lead & Main Photographer", joinSeason: "Reefscape", image: "/images/leads/gordie-packer.jpg" },
];

export const testimonials = [
  {
    id: "electrical",
    quote: "I get hands-on experience with wiring, sensors and troubleshooting, and I love how we come together to solve problems.",
    author: "Elias Macero Gutierrez",
    role: "Electrical",
  },
  {
    id: "programming",
    quote: "This team pushed me to think creatively. Writing autonomous routines has been a rewarding challenge.",
    author: "Lucas D’Souza",
    role: "Programming",
  },
  {
    id: "media",
    quote: "It's not just about building robots, it's about building a brand. I found my passion for design and storytelling.",
    author: "Merwyn Lobo",
    role: "Imagery & Media",
  },
  {
    id: "mechanical",
    quote: "Hands-on engineering, working under pressure and lifelong friendships. Competition season is unmatched.",
    author: "Nathan Varghese",
    role: "Mechanical",
  },
];

export type Sponsor = { name: string; logo: string; w: number; h: number; url?: string };

// "-color" logos keep brand colours; "-mono" ones have black lettering that
// would vanish on the dark background, so they are shown in light grey.
export const sponsorTiers: { tier: string; sponsors: Sponsor[] }[] = [
  {
    tier: "Platinum",
    sponsors: [
      { name: "HCDSB", logo: "/images/sponsors/hcdsb-logo-color.png", w: 800, h: 261, url: "https://www.hcdsb.org/" },
      {
        name: "Bishop Reding",
        logo: "/images/sponsors/bishop-reding-logo-logo-color.png",
        w: 588,
        h: 800,
        url: "https://secondary.hcdsb.org/bishopreding/",
      },
      { name: "Modatek Systems", logo: "/images/sponsors/modatek-systems-logo-mono.png", w: 340, h: 227 },
      { name: "MAGNA Machining", logo: "/images/sponsors/manga-logo-mono.png", w: 647, h: 133 },
    ],
  },
  {
    tier: "Gold",
    sponsors: [
      {
        name: "Gene Haas Foundation",
        logo: "/images/sponsors/gene-haas-logo-color.png",
        w: 715,
        h: 705,
        url: "https://www.haascnc.com/community/gene-haas-foundation.html",
      },
    ],
  },
  {
    tier: "Silver",
    sponsors: [{ name: "Rechner Sensors", logo: "/images/sponsors/rechner-sensors-logo-color.png", w: 441, h: 141 }],
  },
];

export const awards = [
  { year: "2026", event: "Niagara College", award: "Innovation in Control" },
  { year: "2025", event: "Humber", award: "Industrial Design" },
  { year: "2025", event: "Humber", award: "Safety All Star" },
  { year: "2024", event: "Provincials", award: "Rookie Inspiration" },
  { year: "2024", event: "Waterloo", award: "Rookie Inspiration" },
  { year: "2024", event: "Centennial", award: "Rookie All Star" },
];

export const robots = [
  {
    id: "reef-ripper",
    name: "The Reef Ripper",
    season: "Reefscape",
    year: "2025",
    image: "/images/about-us-page/robot-2025.jpg",
    alt: "The Reef Ripper robot inside the competition field cage",
  },
  {
    id: "bishop",
    name: "The Bishop ♝",
    season: "Crescendo",
    year: "2024",
    image: "/images/about-us-page/robot-2024.jpg",
    alt: "Team members working on the Crescendo robot at competition",
  },
];

export const robotSystems: { id: string; title: string; spec: string; body: string; icon: LucideIcon }[] = [
  {
    id: "01",
    title: "Fabrication",
    spec: "CNC · laser cut",
    body: "6061 aluminum and polycarbonate cut on our X-Carve CNCs, with complex parts laser cut by sponsor Sable Metal.",
    icon: Wrench,
  },
  {
    id: "02",
    title: "Drive train",
    spec: "4.9 m/s",
    body: "MK4i swerve modules on NEO motors and Spark Max controllers, running YAGSL on a 32\" × 27.5\" chassis.",
    icon: Gauge,
  },
  {
    id: "03",
    title: "Intake",
    spec: "14 : 45",
    body: "A 2\" under-bumper intake, driven by a NEO through a 14:45 reduction, feeds notes straight into the shooter.",
    icon: PanelBottomClose,
  },
];

export const schoolPoints: { title: string; body: string; icon: LucideIcon }[] = [
  { title: "Academics", body: "AP courses and the SHSM program", icon: GraduationCap },
  { title: "Tech Hub", body: "Coding, CS and engineering classes", icon: Cpu },
  { title: "Achievements", body: "Award-winning programs", icon: Trophy },
  { title: "Community", body: "Clubs, athletics and service", icon: Users },
];

export const mentorReasons: { title: string; body: string; icon: LucideIcon }[] = [
  { title: "Share your knowledge", body: "Coach programming, design, electrical or project management.", icon: GraduationCap },
  { title: "Grow your network", body: "Meet industry professionals, educators and students.", icon: Network },
  { title: "Flexible time", body: "Weekly visits or occasional help in competition season.", icon: CalendarClock },
];

export const donationTiers = [
  { name: "Ruby", amount: "$7,500+", featured: true },
  { name: "Diamond", amount: "$4,500+" },
  { name: "Gold", amount: "$2,500+" },
  { name: "Silver", amount: "$1,000+" },
  { name: "Bronze", amount: "$100+" },
];
