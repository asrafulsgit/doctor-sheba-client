import {
  BadgeCheck,
  CalendarCheck,
  MoveRight,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "../../shared/Reveal";
import heroImage from "@/assets/hero.jpg";
import Image from "next/image";
import { ApplicationMeta } from "@/lib/api/api-client";
import SearchDoctor from "./SearchDoctor";
interface HeroProps {
  metadata: ApplicationMeta | null;
}
const glassCard =
  "absolute rounded-2xl border border-border/60 bg-card/80 shadow-lg shadow-primary/10 backdrop-blur-md";

const Hero = ({ metadata }: HeroProps) => {
  const stats = [
    {
      label: "Doctors",
      value: metadata?.doctorsCount ?? 0,
      suffix: "+",
    },
    {
      label: "Specialties",
      value: metadata?.specialtiesCount ?? 0,
      suffix: "+",
    },
    {
      label: "Rating",
      value: metadata?.totalDoctorsAvgRatings?.toFixed(1) ?? "0.0",
      suffix: "★",
    },
  ];

  const badgeText = `Trusted by ${metadata?.doctorsCount}+ doctors across Bangladesh`;

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-primary-soft/30 to-background">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-28 top-1/4 size-112 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-72 rounded-full bg-teal-300/20 blur-3xl" />
        <div className="absolute inset-0 text-primary/25 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top_left,black_15%,transparent_70%)]" />
      </div>

      <div
        className="mx-auto lg:grid max-w-7xl items-center gap-14 px-4 py-12 
      sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-24"
      >
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-primary shadow-sm backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5" />
              {badgeText}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Digital healthcare,
              <br />
              <span className="relative inline-block">
                <span className="bg-linear-to-r from-primary via-primary to-cyan-500 bg-clip-text text-transparent">
                  made simple.
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-2.5 w-full text-cyan-500/70"
                >
                  <path
                    d="M3 9C70 2 180 2 297 8"
                    pathLength={1}
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="motion-safe:animate-draw motion-safe:[stroke-dasharray:1] motion-safe:[stroke-dashoffset:1]"
                  />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 lg:max-w-xl text-base text-muted-foreground sm:text-lg">
              Find qualified doctors, book appointments in minutes, and keep all
              your prescriptions and medical records in one secure place.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <SearchDoctor />
          </Reveal>

          <Reveal delay={0.32}>
            <dl className="mt-6 border-t border-border pt-6 grid max-w-md grid-cols-3 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="text-xl font-semibold text-foreground">
                    {s.value}
                    {s.suffix}
                  </dd>
                  <dt className="mt-0.5 text-xs text-muted-foreground">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="hidden lg:block relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rotate-3 rounded-[2.5rem] bg-linear-to-br from-primary/25 via-cyan-300/20 to-transparent"
            />
            <div
              aria-hidden
              className="absolute -right-6 -top-6 -z-10 size-40 text-primary/30 [background-image:radial-gradient(currentColor_1.5px,transparent_1.5px)] [background-size:14px_14px]"
            />

            <div className="relative overflow-hidden rounded-4xl rounded-tr-[6rem] rounded-bl-[6rem] border border-white/60 shadow-2xl shadow-primary/20 ring-1 ring-border">
              <Image
                src={heroImage}
                alt="Bangladeshi doctor in a modern clinic"
                width={1536}
                height={1024}
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-4/3 w-full object-cover object-[70%_center] lg:aspect-5/4"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-primary/15 via-transparent to-transparent"
              />
            </div>

            <div
              className={`${glassCard} right-3 top-6 flex items-center gap-3 px-3.5 py-2.5 sm:-right-6 motion-safe:animate-float`}
            >
              <span className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary">
                <CalendarCheck className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Appointment confirmed
                </p>
                <p className="text-xs text-muted-foreground">Today, 4:30 PM</p>
              </div>
            </div>

            <div
              className={`${glassCard} left-3 top-[42%] hidden items-center gap-3 px-3.5 py-2.5 sm:flex sm:-left-6 motion-safe:animate-float-slow`}
            >
              <span className="grid size-9 place-items-center rounded-full bg-emerald-500/10 text-emerald-600">
                <BadgeCheck className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Verified doctor
                </p>
                <p className="text-xs text-muted-foreground">BMDC registered</p>
              </div>
            </div>

            <div
              className={`${glassCard} -bottom-5 left-4 px-3.5 py-2.5 sm:left-8`}
            >
              <p className="text-xs font-medium text-muted-foreground">
                Simple path to care
              </p>
              <p className="mt-1 flex items-center gap-1 font-semibold text-foreground">
                Search <MoveRight className="h-4 w-4 text-primary" /> Schedule{" "}
                <MoveRight className="h-4 w-4 text-primary" /> Consult
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
