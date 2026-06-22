import type { Metadata } from "next";
import { Mail, Instagram, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell BloomRise about your project. Book a free consultation for website development, AI automation, engineering or growth.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-brand-radial" />
      <div className="container-bloom relative z-10 grid gap-12 py-20 sm:py-28 lg:grid-cols-2">
        <Reveal>
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Contact</span>
            <h1 className="text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-gradient">great</span>.
            </h1>
            <p className="max-w-md text-base leading-relaxed text-ink-secondary">
              Tell us where you want to grow. Share a few details and we&apos;ll
              get back to you with how software, automation and smart design can
              help.
            </p>

            <div className="mt-2 space-y-4">
              <a
                href={`mailto:${SITE.email}`}
                className="surface-card flex items-center gap-3 p-4 transition-colors hover:border-brand-purple/30"
              >
                <Mail className="h-5 w-5 text-brand-cyan" />
                <span className="text-sm text-ink-primary">{SITE.email}</span>
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex items-center gap-3 p-4 transition-colors hover:border-brand-purple/30"
              >
                <Instagram className="h-5 w-5 text-brand-cyan" />
                <span className="text-sm text-ink-primary">
                  {SITE.instagramHandle}
                </span>
              </a>
              <div className="surface-card flex items-center gap-3 p-4">
                <Clock className="h-5 w-5 text-brand-cyan" />
                <span className="text-sm text-ink-secondary">
                  We typically reply within one business day.
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
