import {
  BookOpen,
  HeartHandshake,
  Microscope,
} from "lucide-react";
import type { PortfolioCopy } from "@/data/portfolio-content.en";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type InterestsSectionProps = {
  copy: PortfolioCopy["interests"];
};

const interestIcons = [BookOpen, Microscope, HeartHandshake];

export function InterestsSection({ copy }: InterestsSectionProps) {
  return (
    <section className="bg-[#edf2eb] py-16 sm:py-20" id="interests">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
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

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {copy.items.map(({ title, description }, index) => {
            const Icon = interestIcons[index];

            return (
              <Card
                className="group rounded-2xl border-border/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                key={title}
              >
                <CardHeader className="p-5 sm:p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon aria-hidden="true" size={23} strokeWidth={1.8} />
                  </span>
                  <p className="mt-5 text-sm font-bold tracking-[0.1em] text-accent">
                    0{index + 1}
                  </p>
                  <CardTitle className="font-serif text-xl leading-snug text-foreground">
                    {title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                    {description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">
          {copy.note}
        </p>
      </div>
    </section>
  );
}
