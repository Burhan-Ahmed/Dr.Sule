import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";
import type { PortfolioCopy } from "@/data/portfolio-content.en";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

type ContactSectionProps = {
  copy: PortfolioCopy["contact"];
};

const socialLinks = [
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: profile.instagram,
    icon: Instagram,
  },
];

export function ContactSection({ copy }: ContactSectionProps) {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20" id="contact">
      <Card className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-0 bg-[#e8eee6] shadow-none">
        <CardContent className="grid gap-8 p-6 sm:p-9 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
              {copy.label}
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              {copy.introduction}
            </p>
            <Button asChild className="mt-6 h-12 px-5 text-sm sm:text-base">
              <a href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" size={18} /> {profile.email}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </Button>
          </div>
          <div className="rounded-2xl border border-primary/10 bg-white p-5 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-[0.13em] text-muted-foreground">
              {copy.onlineLabel}
            </p>
            <div className="mt-3 divide-y divide-border">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  className="flex min-h-14 items-center justify-between gap-3 text-base font-semibold text-foreground transition-colors hover:text-primary"
                  href={href}
                  key={label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="flex items-center gap-3">
                    <Icon aria-hidden="true" size={19} />
                    {label}
                  </span>
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              ))}
              <a
                className="flex min-h-14 items-center justify-between gap-3 text-base font-semibold text-foreground transition-colors hover:text-primary"
                href={`https://orcid.org/${profile.orcidId}`}
                rel="noreferrer"
                target="_blank"
              >
                <span className="flex items-center gap-3">
                  <span className="grid size-5 place-items-center rounded-full bg-[#a6ce39] text-[0.6rem] font-bold text-white">
                    iD
                  </span>
                  ORCID iD
                </span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a
                className="flex min-h-14 items-center justify-between gap-3 text-base font-semibold text-foreground transition-colors hover:text-primary"
                href={profile.medium}
                rel="noreferrer"
                target="_blank"
              >
                <span className="flex items-center gap-3">
                  <span className="grid size-5 place-items-center rounded-full bg-foreground font-serif text-xs text-white">
                    M
                  </span>
                  Medium
                </span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
