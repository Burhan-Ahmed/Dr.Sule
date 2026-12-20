import { AboutSection } from "@/components/portfolio/about-section";
import { ApproachSection } from "@/components/portfolio/approach-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { GoalsSection } from "@/components/portfolio/goals-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { InterestsSection } from "@/components/portfolio/interests-section";
import { QuoteBand } from "@/components/portfolio/quote-band";
import { ResearchSection } from "@/components/portfolio/research-section";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import {
  portfolioContent,
  type PortfolioLocale,
} from "@/data/portfolio-content";

type HomeProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { lang } = await searchParams;
  const locale: PortfolioLocale = lang === "tr" ? "tr" : "en";
  const content = portfolioContent[locale];

  return (
    <main className="overflow-hidden" lang={locale}>
      <SiteHeader copy={content.header} locale={locale} />
      <HeroSection copy={content.hero} />
      <QuoteBand copy={content.quote} />
      <AboutSection copy={content.about} />
      <ResearchSection copy={content.research} />
      <InterestsSection copy={content.interests} />
      <ApproachSection copy={content.approach} />
      <GoalsSection copy={content.goals} />
      <ContactSection copy={content.contact} />
      <SiteFooter copy={content.footer} />
    </main>
  );
}
