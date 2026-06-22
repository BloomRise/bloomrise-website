import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { SERVICES, CONSULTING } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business growth and engineering services from BloomRise: website development, AI automation, bug fixing, feature development, API integration, software modernization and technical consulting.",
};

export default function ServicesPage() {
  const growth = SERVICES.filter((s) => s.group === "growth");
  const engineering = SERVICES.filter((s) => s.group === "engineering");

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial" />
        <div className="container-bloom relative z-10 py-20 text-center sm:py-28">
          <SectionHeading
            eyebrow="Services"
            title={<>Build. Automate. <span className="text-gradient">Grow.</span></>}
            subtitle="Two practices, one premium partner — growth services that bring you customers, and engineering services that keep your product strong."
          />
        </div>
      </section>

      <section className="container-bloom pb-8">
        <Reveal>
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-ink-primary">
            Business Growth Services
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {growth.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-bloom py-16">
        <Reveal>
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-ink-primary">
            Engineering Services
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {engineering.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-white/5 bg-bg-surface/30">
        <div className="container-bloom py-20">
          <SectionHeading
            eyebrow="Technical Consulting"
            title={<>Expert guidance, by the <span className="text-gradient">hour</span></>}
            subtitle="Senior technical input when you need a second pair of eyes on direction, architecture or code."
          />
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-3">
            {CONSULTING.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="surface-card flex h-full flex-col items-center gap-3 p-6 text-center">
                  <Check className="h-6 w-6 text-state-success" />
                  <h3 className="text-base font-semibold text-ink-primary">
                    {item.title}
                  </h3>
                  <span className="text-sm font-semibold text-gradient">
                    {item.price}
                  </span>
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
