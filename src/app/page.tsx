import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { BuildWithDevinSection } from "@/components/BuildWithDevinSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { LearnWorkTogetherSection } from "@/components/LearnWorkTogetherSection";
import { IntegrationsSection } from "@/components/IntegrationsSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <BuildWithDevinSection />
        <UseCasesSection />
        <LearnWorkTogetherSection />
        <IntegrationsSection />
      </main>
      <SiteFooter />
    </>
  );
}
