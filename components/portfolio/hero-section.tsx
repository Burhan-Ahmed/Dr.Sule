import {
  ArrowDown,
  ArrowRight,
  Check,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { profile } from "@/data/profile";
import type {
  PortfolioCopy,
  PortfolioLocale,
} from "@/data/portfolio-content.en";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type HeroSectionProps = {
  copy: PortfolioCopy["hero"];
  locale: PortfolioLocale;
};

export function HeroSection({ copy, locale }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-surface mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:pb-20 lg:pt-16"
      id="home"
    >
      <div className="lg:col-span-7">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-semibold text-primary shadow-sm sm:text-sm">
          <span className="size-2 rounded-full bg-accent" />
          {copy.eyebrow}
        </div>

        <h1
          className="max-w-4xl text-balance font-serif text-[clamp(2.8rem,6.1vw,5.25rem)] leading-[1.04] tracking-[-0.045em] text-foreground"
          id="hero-title"
        >
          {copy.title}
          <span className="mt-2 block italic text-primary">
            {copy.titleEmphasis}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {copy.introduction}
        </p>

        <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button asChild className="h-12 px-5 text-sm sm:text-base">
            <a href="#about">
              {copy.discover} <ArrowRight aria-hidden="true" size={18} />
            </a>
          </Button>
          <Button
            asChild
            className="h-12 px-5 text-sm sm:text-base"
            variant="outline"
          >
            <a href="#contact">
              <ArrowDown aria-hidden="true" size={17} /> {copy.contact}
            </a>
          </Button>
        </div>

        <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 border-t border-border pt-5">
          <div className="flex items-center gap-3">
            <GraduationCap
              aria-hidden="true"
              className="text-primary"
              size={20}
            />
            <div>
              <p className="text-sm font-bold text-foreground">
                {profile.education.primary.qualification[locale]}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {profile.education.primary.institution[locale]} ·{" "}
                {profile.education.primary.year}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Check aria-hidden="true" className="text-primary" size={19} />
            <div>
              <p className="text-sm font-bold text-foreground">
                {copy.evidence}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {copy.learning}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[28rem] lg:col-span-5 lg:max-w-none">
        <Card className="relative min-h-[25rem] overflow-hidden rounded-[2rem] border-0 bg-gradient-to-br from-[#e7eee4] via-[#dce7dc] to-[#f0dfd2] shadow-[0_30px_90px_-40px_rgba(27,65,52,0.42)] sm:min-h-[30rem]">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 size-72 rounded-full border border-primary/15"
          />
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 size-52 rounded-full border border-primary/15"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-[78%] w-[75%] -translate-x-1/2 rounded-t-[48%] bg-gradient-to-b from-[#8ea58e] to-[#466956]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[48%] w-[54%] rounded-tr-[100%] bg-[#b7c6ad]/90"
          />
          <div className="absolute left-1/2 top-[18%] z-10 grid size-28 -translate-x-1/2 place-items-center rounded-full bg-[#c77f62]/90 p-3 text-center text-xs font-semibold text-white shadow-xl ring-8 ring-white/15 sm:size-36 sm:text-sm">
            <span>
              <span className="mb-2 block text-3xl">✳</span>
              {copy.portraitPlaceholder}
            </span>
          </div>
          <CardContent className="absolute inset-x-0 bottom-0 z-20 p-5 text-white sm:p-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[0.65rem] font-semibold tracking-wide backdrop-blur sm:text-xs">
              <Sparkles aria-hidden="true" size={14} />
              {copy.portraitBadge}
            </span>
            <p className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">
              {copy.portraitTitle}
              <br />
              {copy.portraitTitleEmphasis}
            </p>
            <p className="mt-2 text-sm leading-6 text-white/85">
              {copy.portraitDescription}
            </p>
          </CardContent>
        </Card>
        <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-border bg-white px-5 py-3 shadow-xl sm:block lg:-left-9">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {copy.groundedLabel}
          </p>
          <p className="mt-1 font-serif text-lg font-semibold text-foreground">
            {copy.groundedValue}
          </p>
        </div>
      </div>
    </section>
  );
}
