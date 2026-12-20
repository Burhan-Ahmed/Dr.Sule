import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import type { PortfolioCopy } from "@/data/portfolio-content.en";

type SiteFooterProps = {
  copy: PortfolioCopy["footer"];
};

export function SiteFooter({ copy }: SiteFooterProps) {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <p className="font-serif text-lg font-semibold text-foreground">
          {profile.name}
        </p>
        <p>{copy.tagline}</p>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a
          className="inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-accent"
          href="#home"
        >
          {copy.backToTop} <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </footer>
  );
}
