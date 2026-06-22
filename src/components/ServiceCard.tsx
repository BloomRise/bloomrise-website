import { Check } from "lucide-react";
import type { Service } from "@/lib/data";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <div className="surface-card group flex h-full flex-col gap-5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/30 hover:shadow-glow">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-inset ring-white/10">
        <Icon className="h-6 w-6 text-brand-cyan" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-ink-primary">{service.title}</h3>
        <p className="text-sm leading-relaxed text-ink-secondary">
          {service.description}
        </p>
      </div>
      <ul className="mt-auto space-y-2">
        {service.deliverables.slice(0, 4).map((d) => (
          <li key={d} className="flex items-start gap-2 text-sm text-ink-secondary">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-state-success" />
            <span>{d}</span>
          </li>
        ))}
      </ul>
      <div className="border-t border-white/5 pt-4">
        <span className="text-sm font-semibold text-gradient">{service.price}</span>
      </div>
    </div>
  );
}
