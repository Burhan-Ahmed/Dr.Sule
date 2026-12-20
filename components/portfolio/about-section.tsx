import { ChefHat, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import type {
  PortfolioCopy,
  PortfolioLocale,
} from "@/data/portfolio-content.en";
import { Card, CardContent } from "@/components/ui/card";

type AboutSectionProps = {
  copy: PortfolioCopy["about"];
  locale: PortfolioLocale;
};

export function AboutSection({ copy, locale }: AboutSectionProps) {
  return (
    <section
      className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:px-12"
      id="about"
    >
      <div className="lg:col-span-5">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
          {copy.label}
        </p>
        <h2 className="mt-4 text-balance font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
          {copy.title}
          <span className="block italic text-accent">{copy.titleEmphasis}</span>
        </h2>
      </div>
      <div className="lg:col-span-7">
        <p className="min-h-[10.5rem] text-base leading-7 text-foreground sm:min-h-0 sm:text-lg sm:leading-8">
          {copy.paragraphOne}
        </p>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {copy.paragraphTwo}
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <Card className="rounded-2xl border-border/80 bg-muted/55 shadow-none">
            <CardContent className="flex items-start gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap aria-hidden="true" size={22} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.13em] text-muted-foreground">
                  {copy.educationLabel}
                </p>
                <p className="mt-1 text-base font-bold text-foreground">
                  {profile.education.primary.qualification[locale]}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {profile.education.primary.institution[locale]} ·{" "}
                  {profile.education.primary.year}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border/80 bg-muted/55 shadow-none">
            <CardContent className="flex items-start gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <ChefHat aria-hidden="true" size={22} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.13em] text-muted-foreground">
                  {copy.additionalStudyLabel}
                </p>
                <p className="mt-1 text-base font-bold text-foreground">
                  {profile.education.additional.qualification[locale]}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {profile.education.additional.institution[locale]}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
