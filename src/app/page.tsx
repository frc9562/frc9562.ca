import { Awards } from "@/components/home/Awards";
import { FirstIndex } from "@/components/home/FirstIndex";
import { Hero } from "@/components/home/Hero";
import { MomentCta } from "@/components/home/MomentCta";
import { Quotes } from "@/components/home/Quotes";
import { Robots } from "@/components/home/Robots";
import { School } from "@/components/home/School";
import { Sponsors } from "@/components/home/Sponsors";
import { Subteams } from "@/components/home/Subteams";
import { Leads } from "@/components/shared/Leads";

// Same order as the original site (hero, About FIRST, sub-teams, school, team,
// sponsors, testimonials), with robots and awards after the team.
export default function Home() {
  return (
    <>
      <Hero />
      <FirstIndex />
      <Subteams />
      <School />
      <Leads />
      <Robots />
      <Awards />
      <Sponsors />
      <Quotes />
      <MomentCta />
    </>
  );
}
