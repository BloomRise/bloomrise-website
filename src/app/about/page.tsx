import type { Metadata } from "next";
import { Cpu, Lightbulb, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "BloomRise combines software engineering, AI automation and digital growth under one premium brand to help businesses build, automate and grow.",
};

const PILLARS = [
  {
    icon: Cpu,
    title: "Technology",
    description:
      "We build on a modern stack and engineering best practices — clean, scalable and production-ready by default.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We pair classic software craft with AI automation to remove busywork and unlock new ways to serve customers.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    description:
      "Every project is measured against a single question: does it help the business scale?",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial" />
        <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
        <div className="container-bloom relative z-10 py-20 text-center sm:py-28">
          <SectionHeading
            eyebrow="About BloomRise"
            title={<>Built to help businesses <span className="text-gradient">rise</span></>}
            subtitle="BloomRise represents growth, transformation and momentum — helping businesses evolve, automate and scale through modern technology."
          />
        </div>
      </section>

      <section className="container-bloom pb-8">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink-secondary">
              Most agencies do one thing. Marketing teams can&apos;t ship
              software. Software shops don&apos;t drive growth. BloomRise brings
              software engineering, AI automation and digital growth together
              under a single premium brand — so businesses get one partner for
              the whole journey.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-lg leading-relaxed text-ink-secondary">
              <span className="font-semibold text-ink-primary">Bloom</span>{" "}
              stands for growth and transformation.{" "}
              <span className="font-semibold text-ink-primary">Rise</span>{" "}
              stands for scale and success. Together, they describe what we do:
              help businesses grow, evolve, automate and scale through
              technology.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-bloom py-16">
        <div className="grid gap-6 sm:grid-cols-3">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={i * 0.05}>
                <div className="surface-card flex h-full flex-col gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-inset ring-white/10">
                    <Icon className="h-6 w-6 text-brand-cyan" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink-primary">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}
