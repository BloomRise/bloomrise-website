import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";
import { LogoIcon } from "@/components/Logo";
import { SERVICES, PROJECTS, WHY, PROCESS } from "@/lib/data";

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial" />
        <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
        <div className="container-bloom relative z-10 flex flex-col items-center gap-8 py-24 text-center sm:py-32">
          <Reveal>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-brand-cyan" />
              Software · AI Automation · Growth
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-ink-primary sm:text-6xl">
              Build. Automate. <span className="text-gradient">Grow.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Helping businesses scale through software development, AI automation
              and digital growth.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="primary" withArrow>
                Book a Free Consultation
              </Button>
              <Button href="/portfolio" variant="secondary">
                View Portfolio
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <LogoIcon className="mt-6 h-20 w-20 animate-float opacity-90" />
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="container-bloom py-20 sm:py-28">
        <SectionHeading
          eyebrow="Services"
          title={<>Everything you need to <span className="text-gradient">scale</span></>}
          subtitle="Engineering, automation and growth under one premium brand — so you don't have to juggle multiple vendors."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="/services" variant="secondary" withArrow>
            View all services
          </Button>
        </div>
      </section>

      {/* Portfolio */}
      <section className="border-y border-white/5 bg-bg-surface/30">
        <div className="container-bloom py-20 sm:py-28">
          <SectionHeading
            eyebrow="Portfolio"
            title={<>Work that <span className="text-gradient">performs</span></>}
            subtitle="Real, live projects across fitness, healthcare automation and hospitality."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why BloomRise */}
      <section className="container-bloom py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why BloomRise"
          title={<>A partner built like a <span className="text-gradient">SaaS</span></>}
          subtitle="Premium, modern and growth-focused — not a freelancer portfolio or a generic agency."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {WHY.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="surface-card flex h-full flex-col gap-3 p-6">
                <h3 className="text-lg font-semibold text-ink-primary">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-white/5 bg-bg-surface/30">
        <div className="container-bloom py-20 sm:py-28">
          <SectionHeading
            eyebrow="Process"
            title={<>How we <span className="text-gradient">work</span></>}
            subtitle="A clear, four-step path from first conversation to measurable growth."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.05}>
                <div className="surface-card flex h-full flex-col gap-3 p-6">
                  <span className="text-3xl font-bold text-gradient">{step.step}</span>
                  <h3 className="text-lg font-semibold text-ink-primary">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
