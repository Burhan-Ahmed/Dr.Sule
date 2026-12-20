import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  GraduationCap,
  HeartHandshake,
  Instagram,
  Linkedin,
  Mail,
  Microscope,
  Sparkles,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const interests = [
  {
    icon: BookOpen,
    title: "Nutrition education",
    description:
      "Making nutrition science clear, useful, and welcoming for everyday life.",
  },
  {
    icon: Microscope,
    title: "Food science",
    description:
      "Understanding the research, ingredients, and processes behind the food we eat.",
  },
  {
    icon: HeartHandshake,
    title: "Person-centred care",
    description:
      "Approaching wellbeing with empathy, respect, and an understanding of real life.",
  },
];

const approach = [
  {
    number: "01",
    title: "Listen with care",
    description:
      "Start with a person's goals, culture, routines, and lived experience.",
  },
  {
    number: "02",
    title: "Ground it in evidence",
    description:
      "Use credible research and clear communication—not trends or judgement.",
  },
  {
    number: "03",
    title: "Make it practical",
    description:
      "Focus on realistic next steps that support a sustainable relationship with food.",
  },
];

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

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            aria-label={`${profile.name}, home`}
            className="flex items-center gap-3"
            href="#home"
          >
            <span className="grid size-10 place-items-center rounded-full bg-primary font-serif text-2xl italic text-primary-foreground">
              s.
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-base font-semibold sm:text-lg">
                {profile.name}
              </span>
              <span className="mt-1 hidden text-[0.68rem] font-semibold tracking-[0.12em] text-muted-foreground sm:block">
                FOOD SCIENCE · NUTRITION
              </span>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex"
          >
            <a className="transition-colors hover:text-primary" href="#about">
              About
            </a>
            <a className="transition-colors hover:text-primary" href="#interests">
              Interests
            </a>
            <a className="transition-colors hover:text-primary" href="#approach">
              My approach
            </a>
          </nav>

          <Button asChild className="h-11 px-5 text-sm">
            <a href="#contact">
              Get in touch <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </Button>
        </div>
      </header>

      <section
        aria-labelledby="hero-title"
        className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:pb-28 lg:pt-24"
        id="home"
      >
        <div className="lg:col-span-7">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-white/80 px-4 py-2.5 text-sm font-semibold text-primary shadow-sm">
            <span className="size-2.5 rounded-full bg-accent" />
            FOOD SCIENCE GRADUATE · FUTURE DIETITIAN
          </div>

          <h1
            className="max-w-4xl font-serif text-[clamp(3.2rem,7.2vw,6.25rem)] leading-[1.02] tracking-[-0.045em] text-foreground"
            id="hero-title"
          >
            Nutrition grounded in science.
            <span className="mt-2 block italic text-primary">
              Care shaped around people.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
            I&apos;m {profile.firstName}, a food science graduate taking my
            next steps toward dietetics. I care about making nutrition
            knowledge clear, compassionate, and useful in everyday life.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild className="h-13 px-6 text-base">
              <a href="#about">
                Discover my story <ArrowRight aria-hidden="true" size={18} />
              </a>
            </Button>
            <Button asChild className="h-13 px-6 text-base" variant="outline">
              <a href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" size={17} /> Contact me
              </a>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-6">
            <div className="flex items-center gap-3">
              <GraduationCap
                aria-hidden="true"
                className="text-primary"
                size={21}
              />
              <div>
                <p className="text-sm font-bold text-foreground">
                  {profile.education}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {profile.educationInstitution}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Check
                aria-hidden="true"
                className="text-primary"
                size={20}
              />
              <div>
                <p className="text-sm font-bold text-foreground">
                  Evidence-informed
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Always learning
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[31rem] lg:col-span-5 lg:max-w-none">
          <Card className="relative min-h-[28rem] overflow-hidden rounded-[2rem] border-0 bg-gradient-to-br from-[#e7eee4] via-[#dce7dc] to-[#f0dfd2] shadow-[0_30px_90px_-40px_rgba(27,65,52,0.42)] sm:min-h-[34rem]">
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
            <div className="absolute left-1/2 top-[18%] z-10 grid size-32 -translate-x-1/2 place-items-center rounded-full bg-[#c77f62]/90 text-center text-sm font-semibold text-white shadow-xl ring-8 ring-white/15 sm:size-40">
              <span>
                <span className="mb-2 block text-3xl">✳</span>
                Portrait
                <br />
                placeholder
              </span>
            </div>
            <CardContent className="absolute inset-x-0 bottom-0 z-20 p-6 text-white sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold tracking-wide backdrop-blur">
                <Sparkles aria-hidden="true" size={14} />
                YOUR PROFESSIONAL PORTRAIT
              </span>
              <p className="mt-4 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
                Science first.
                <br />
                People always.
              </p>
              <p className="mt-3 text-sm leading-6 text-white/85">
                Replace this artwork with a warm, natural-light headshot.
              </p>
            </CardContent>
          </Card>
          <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-border bg-white px-5 py-4 shadow-xl sm:block lg:-left-9">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Grounded in
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-foreground">
              Food science
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white py-6 sm:py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:px-8 md:flex-row md:text-left lg:px-12">
          <span className="text-2xl text-accent" aria-hidden="true">
            ✳
          </span>
          <p className="max-w-4xl font-serif text-xl leading-8 text-foreground sm:text-2xl">
            Good nutrition isn&apos;t about perfection. It&apos;s about
            understanding, possibility, and care.
          </p>
          <span className="text-xs font-bold tracking-[0.12em] text-muted-foreground">
            A BELIEF I BRING TO EVERY ROOM
          </span>
        </div>
      </section>

      <section
        className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-20 lg:px-12"
        id="about"
      >
        <div className="lg:col-span-5">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
            A little about me
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            From food science
            <span className="block italic text-accent">to people-first care.</span>
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="text-lg leading-8 text-foreground sm:text-xl sm:leading-9">
            My food science background taught me to look closely at what is
            behind the food on our plates. My interest in nutrition showed me
            how meaningful that knowledge becomes when it is shared with
            empathy and respect.
          </p>
          <p className="mt-5 text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
            I&apos;m building a career where rigorous thinking and genuine
            human connection belong at the same table. This portfolio is a
            snapshot of what I value, what I&apos;m learning, and where I hope
            to go next.
          </p>
          <Card className="mt-8 rounded-2xl border-border/80 bg-muted/55 shadow-none">
            <CardContent className="flex items-start gap-4 p-5 sm:p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap aria-hidden="true" size={24} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.13em] text-muted-foreground">
                  Education
                </p>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {profile.education}
                </p>
                <p className="mt-1 text-base text-muted-foreground">
                  {profile.educationInstitution}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-[#edf2eb] py-20 sm:py-28" id="interests">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
              What matters to me
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              A whole-person view of nutrition.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              The areas I&apos;m curious about and hope to keep growing in.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {interests.map(({ icon: Icon, title, description }, index) => (
              <Card
                className="group rounded-2xl border-border/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                key={title}
              >
                <CardHeader className="p-6 sm:p-7">
                  <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon aria-hidden="true" size={25} strokeWidth={1.8} />
                  </span>
                  <p className="mt-6 text-sm font-bold tracking-[0.1em] text-accent">
                    0{index + 1}
                  </p>
                  <CardTitle className="font-serif text-2xl leading-snug text-foreground">
                    {title}
                  </CardTitle>
                  <CardDescription className="text-base leading-7 text-muted-foreground">
                    {description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-muted-foreground">
            These are areas of interest—not a list of clinical services.
          </p>
        </div>
      </section>

      <section
        className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-5 lg:gap-20 lg:px-12"
        id="approach"
      >
        <div className="lg:col-span-2">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
            My approach
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Good care starts with listening.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Nutrition is personal. A good conversation should make room for the
            person—not just the plate.
          </p>
        </div>
        <div className="divide-y divide-border border-y border-border lg:col-span-3">
          {approach.map((item) => (
            <div
              className="grid gap-3 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7"
              key={item.number}
            >
              <span className="pt-1 text-sm font-bold tracking-wide text-accent">
                {item.number}
              </span>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-muted-foreground sm:text-lg">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/70">
            Still growing
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
            Curious by nature.
            <span className="block italic text-[#f0c4aa]">Committed to learning.</span>
          </h2>
          <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
            {profile.currentGoals.map((goal, index) => (
              <Card
                className="rounded-2xl border-white/15 bg-white/10 text-white shadow-none backdrop-blur-sm"
                key={goal}
              >
                <CardContent className="p-5">
                  <p className="text-sm font-bold text-[#f0c4aa]">
                    0{index + 1}
                  </p>
                  <p className="mt-3 text-base leading-7 text-white/90">
                    {goal}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28" id="contact">
        <Card className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-0 bg-[#e8eee6] shadow-none">
          <CardContent className="grid gap-10 p-7 sm:p-10 md:grid-cols-2 md:items-center md:p-14 lg:p-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
                Let&apos;s connect
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
                Let&apos;s start a conversation.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                I&apos;m glad to connect with fellow students, mentors, and
                people who care about food, science, and better health.
              </p>
              <Button asChild className="mt-7 h-13 px-6 text-base">
                <a href={`mailto:${profile.email}`}>
                  <Mail aria-hidden="true" size={18} /> {profile.email}
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </Button>
            </div>
            <div className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.13em] text-muted-foreground">
                Find me online
              </p>
              <div className="mt-4 divide-y divide-border">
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

      <footer className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-sm text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p className="font-serif text-lg font-semibold text-foreground">
            {profile.name}
          </p>
          <p>Food science, nutrition, and people-first care.</p>
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a
            className="inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-accent"
            href="#home"
          >
            Back to top <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
      </footer>
    </main>
  );
}
