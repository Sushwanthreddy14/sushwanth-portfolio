"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, GitFork } from "lucide-react";
import type { Project } from "@/data/site";
import { revealItem } from "./Reveal";
import { ProjectMedia } from "./ProjectMedia";

export function ProjectCard({ project: p }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      variants={revealItem}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-bg-elevated p-7 ${
        p.size === "lg" ? "sm:col-span-2 sm:p-10" : ""
      }`}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
        style={{ background: "var(--accent)" }}
      />

      <div className="relative">
        <ProjectMedia project={p} large={p.size === "lg"} />

        <div className="mt-6 flex items-start justify-between gap-4">
          <h3
            className={`font-display font-semibold tracking-tight ${
              p.size === "lg" ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            {p.title}
          </h3>
          <div className="flex shrink-0 gap-2">
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} repository`}
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-text-muted transition-colors hover:border-border-strong hover:text-text"
              >
                <GitFork size={16} />
              </a>
            )}
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} live site`}
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-text-muted transition-colors hover:border-border-strong hover:text-text"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        <p className={`mt-3 text-text-muted ${p.size === "lg" ? "max-w-xl text-base" : "text-sm"}`}>
          {p.description}
        </p>
      </div>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-xs text-text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
