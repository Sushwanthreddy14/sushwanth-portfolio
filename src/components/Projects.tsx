"use client";

import { projects } from "@/data/site";
import { Reveal, RevealGroup } from "./Reveal";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="work" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">01 · Selected Work</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Things I&apos;ve built
              </h2>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
