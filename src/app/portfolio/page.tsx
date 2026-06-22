import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore BloomRise projects: a modern gym website, an AI dental assistant and a restaurant website experience — all live and built to perform.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial" />
        <div className="container-bloom relative z-10 py-20 text-center sm:py-28">
          <SectionHeading
            eyebrow="Portfolio"
            title={<>Projects that <span className="text-gradient">prove it</span></>}
            subtitle="Live work across fitness, healthcare automation and hospitality — each built to a premium, production-ready standard."
          />
        </div>
      </section>

      <section className="container-bloom space-y-12 pb-8">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.05}>
            <article className="surface-card grid gap-0 overflow-hidden lg:grid-cols-2">
              {/* visual */}
              <div className="group relative min-h-[260px] overflow-hidden bg-gradient-to-br from-brand-purple/20 via-brand-blue/10 to-brand-cyan/20">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-bg-card/30 grid-overlay" />
                )}
                {/* overlay gradient for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                {/* category badge */}
                <span className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur">
                  {project.category}
                </span>
              </div>

              {/* content */}
              <div className="flex flex-col gap-5 p-8">
                <p className="text-base leading-relaxed text-ink-secondary">
                  {project.purpose}
                </p>
                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink-secondary">
                    Key features
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-ink-secondary"
                      >
                        <Check className="h-4 w-4 shrink-0 text-state-success" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  View live project
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <CTASection />
    </>
  );
}
