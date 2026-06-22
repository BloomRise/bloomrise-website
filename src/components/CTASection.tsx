import { Reveal } from "./Reveal";
import { Button } from "./ui/Button";

export function CTASection() {
  return (
    <section className="container-bloom py-20 sm:py-28">
      <Reveal>
        <div className="surface-card relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-brand-radial" />
          <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6">
            <h2 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Let&apos;s build something <span className="text-gradient">great</span>.
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
              Tell us where you want to grow. We&apos;ll show you how software,
              automation and smart design can get you there.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="primary" withArrow>
                Book a Free Consultation
              </Button>
              <Button href="/portfolio" variant="secondary">
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
