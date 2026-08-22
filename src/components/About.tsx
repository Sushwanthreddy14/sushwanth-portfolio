"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { education, experience, profile, skills } from "@/data/site";
import { Reveal, RevealGroup, revealItem } from "./Reveal";

function Timeline({ title, items }: { title: string; items: typeof experience }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-text-faint">{title}</p>
      <div className="mt-5 space-y-8">
        {items.map((item, i) => (
          <div key={i} className="relative border-l border-border pl-6">
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display font-semibold">{item.role}</h4>
              <span className="font-mono text-xs text-text-faint">{item.period}</span>
            </div>
            <p className="mt-1 text-sm text-text-muted">{item.org}</p>
            {item.description && (
              <p className="mt-2 text-sm text-text-muted">{item.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">02 · About</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              A bit about me
            </h2>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-border-strong"
            >
              Download resume
              <Download size={15} className="transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1.4fr]">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-text-muted">{profile.bio}</p>
            </Reveal>

            <div className="mt-10 space-y-6">
              {skills.map((group, i) => (
                <Reveal key={group.group} delay={i * 0.05}>
                  <p className="font-mono text-xs uppercase tracking-widest text-text-faint">
                    {group.group}
                  </p>
                  <RevealGroup className="mt-3 flex flex-wrap gap-2" stagger={0.03}>
                    {group.items.map((s) => (
                      <motion.span
                        key={s}
                        variants={revealItem}
                        whileHover={{ scale: 1.05 }}
                        className="rounded-full border border-border bg-bg-elevated px-3.5 py-1.5 text-sm text-text"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </RevealGroup>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <Reveal>
              <Timeline title="Experience" items={experience} />
            </Reveal>
            <Reveal delay={0.1}>
              <Timeline title="Education" items={education} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
