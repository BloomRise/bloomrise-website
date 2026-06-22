import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

const accents: Record<Project["accent"], string> = {
  blue: "from-brand-blue/30 to-brand-blue/0",
  purple: "from-brand-purple/30 to-brand-purple/0",
  cyan: "from-brand-cyan/30 to-brand-cyan/0",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="surface-card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/30 hover:shadow-glow"
    >
      {/* project preview image */}
      <div
        className={`relative h-44 overflow-hidden bg-gradient-to-br ${accents[project.accent]} grid-overlay`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-bg-card/40" />
            <span className="relative z-10 flex h-full items-center justify-center px-6 text-center text-lg font-bold tracking-tight text-ink-primary">
              {project.title}
            </span>
          </>
        )}
        <span className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-bg-base/60 px-3 py-1 text-xs text-ink-secondary backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="text-sm leading-relaxed text-ink-secondary">{project.purpose}</p>
        <div className="flex flex-wrap gap-2">
          {project.features.map((f) => (
            <span
              key={f}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-ink-secondary"
            >
              {f}
            </span>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan">
          View live project
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}
