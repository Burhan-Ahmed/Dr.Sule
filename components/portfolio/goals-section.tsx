import type { PortfolioCopy } from "@/data/portfolio-content.en";
import { Card, CardContent } from "@/components/ui/card";

type GoalsSectionProps = {
  copy: PortfolioCopy["goals"];
};

export function GoalsSection({ copy }: GoalsSectionProps) {
  return (
    <section className="goals-surface bg-primary py-16 text-primary-foreground sm:py-20">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/70">
          {copy.label}
        </p>
        <h2 className="mt-3 text-balance font-serif text-3xl leading-tight sm:text-4xl">
          {copy.title}
          <span className="block italic text-[#f0c4aa]">
            {copy.titleEmphasis}
          </span>
        </h2>
        <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
          {copy.items.map((goal, index) => (
            <Card
              className="rounded-2xl border-white/15 bg-white/10 text-white shadow-none backdrop-blur-sm"
              key={goal}
            >
              <CardContent className="p-5">
                <p className="text-sm font-bold text-[#f0c4aa]">
                  0{index + 1}
                </p>
                <p className="mt-3 text-sm leading-6 text-white/90 sm:text-base sm:leading-7">
                  {goal}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
