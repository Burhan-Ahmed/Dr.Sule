import type { PortfolioCopy } from "@/data/portfolio-content.en";

type ApproachSectionProps = {
  copy: PortfolioCopy["approach"];
};

export function ApproachSection({ copy }: ApproachSectionProps) {
  return (
    <section
      className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-5 lg:gap-16 lg:px-12"
      id="approach"
    >
      <div className="lg:col-span-2">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
          {copy.label}
        </p>
        <h2 className="mt-3 text-balance font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {copy.introduction}
        </p>
      </div>
      <div className="divide-y divide-border border-y border-border lg:col-span-3">
        {copy.steps.map((item, index) => (
          <div
            className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-6"
            key={item.title}
          >
            <span className="pt-1 text-sm font-bold tracking-wide text-accent">
              0{index + 1}
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-7 text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
