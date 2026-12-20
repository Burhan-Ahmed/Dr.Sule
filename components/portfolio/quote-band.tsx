import type { PortfolioCopy } from "@/data/portfolio-content.en";

type QuoteBandProps = {
  copy: PortfolioCopy["quote"];
};

export function QuoteBand({ copy }: QuoteBandProps) {
  return (
    <section className="border-y border-border bg-white py-5 sm:py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-center sm:px-8 md:flex-row md:text-left lg:px-12">
        <span className="text-2xl text-accent" aria-hidden="true">
          ✳
        </span>
        <p className="max-w-4xl text-balance font-serif text-lg leading-7 text-foreground sm:text-xl">
          {copy.statement}
        </p>
        <span className="text-[0.65rem] font-bold tracking-[0.12em] text-muted-foreground sm:text-xs">
          {copy.attribution}
        </span>
      </div>
    </section>
  );
}
