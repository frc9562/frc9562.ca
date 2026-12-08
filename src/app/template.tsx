import { PageTransition } from "@/components/motion/PageTransition";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <PageTransition>
      <main id="main" className="scroll-mt-18 md:scroll-mt-20">
        {children}
      </main>
    </PageTransition>
  );
}
