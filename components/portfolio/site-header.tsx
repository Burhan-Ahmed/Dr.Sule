import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import type {
  PortfolioCopy,
  PortfolioLocale,
} from "@/data/portfolio-content.en";
import { Button } from "@/components/ui/button";

type SiteHeaderProps = {
  copy: PortfolioCopy["header"];
  locale: PortfolioLocale;
};

export function SiteHeader({ copy, locale }: SiteHeaderProps) {
  const navigationIds = ["about", "research", "interests", "approach"];

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a
          aria-label={`${profile.name}, home`}
          className="flex shrink-0 items-center gap-3"
          href="#home"
        >
          <span className="grid size-9 place-items-center rounded-full bg-primary font-serif text-xl italic text-primary-foreground">
            s.
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-serif text-base font-semibold sm:text-lg">
              {profile.name}
            </span>
            <span className="mt-1 hidden text-[0.68rem] font-semibold tracking-[0.12em] text-muted-foreground sm:block">
              {copy.subtitle}
            </span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 text-sm font-medium text-muted-foreground lg:flex lg:gap-6"
        >
          {copy.navigation.map((label, index) => (
            <a
              className="transition-colors hover:text-primary"
              href={`#${navigationIds[index]}`}
              key={label}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label={copy.languageLabel}
            className="flex items-center rounded-full border border-border bg-white p-1 text-xs font-bold"
          >
            {(["en", "tr"] as const).map((option) => (
              <Link
                aria-current={locale === option ? "page" : undefined}
                className={`rounded-full px-2.5 py-1.5 transition-colors ${
                  locale === option
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-primary"
                }`}
                href={`/?lang=${option}`}
                key={option}
                lang={option}
              >
                {option.toUpperCase()}
              </Link>
            ))}
          </nav>
          <Button asChild className="h-10 w-10 p-0 text-sm sm:w-auto sm:px-4">
            <a aria-label={copy.contact} href="#contact">
              <span className="hidden sm:inline">{copy.contact}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
