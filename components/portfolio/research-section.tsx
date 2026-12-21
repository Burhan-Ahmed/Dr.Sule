import { ArrowUpRight, Award, BookOpen } from "lucide-react";
import type { PortfolioCopy } from "@/data/portfolio-content.en";
import { Card, CardContent } from "@/components/ui/card";

type ResearchSectionProps = {
  copy: PortfolioCopy["research"];
};

export function ResearchSection({ copy }: ResearchSectionProps) {
  return (
    <section
      className="border-y border-border py-16 sm:py-20"
      id="research"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-12">
        <div className="lg:col-span-5">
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

        <div className="grid gap-5 lg:col-span-7">
          <Card className="rounded-2xl border-border/80 bg-[#f6f7f2] shadow-none">
            <CardContent className="p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen aria-hidden="true" size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">
                    {copy.role}
                  </p>
                  <h3 className="mt-2 text-balance font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {copy.paperTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {copy.source}
                  </p>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {copy.pages}
                  </p>
                  <a
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
                    href="https://dergipark.org.tr/en/pub/currresnutrscidiet/article/2067900"
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.action}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border/80 bg-[#f6f7f2] shadow-none">
            <CardContent className="p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Award aria-hidden="true" size={22} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">
                    {copy.trainingProvider}
                  </p>
                  <h3 className="mt-2 text-balance font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {copy.trainingTitle}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    {copy.trainingDate}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                    {copy.trainingTopics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                  <p className="mt-4 break-all text-sm text-muted-foreground">
                    {copy.certificateIdLabel}:{" "}
                    <span className="font-mono text-foreground">
                      {copy.certificateId}
                    </span>
                  </p>
                  <a
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
                    href="https://saglikca.com.tr/assets/uploads/certificates/cert_606_1797349212_0.pdf"
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.certificateAction}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
