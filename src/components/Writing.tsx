"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { writing } from "@/data/site";
import { Reveal, RevealGroup, revealItem } from "./Reveal";

export function Writing() {
  return (
    <section id="writing" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">03 · Writing</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Thoughts on code &amp; craft
          </h2>
          <p className="mt-4 max-w-xl text-text-muted">
            I write about how I actually build things — process, tradeoffs, and the
            stuff that doesn&apos;t make it into a README.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {writing.map((post) => (
            <motion.a
              key={post.title}
              href={post.href}
              variants={revealItem}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-bg-elevated p-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-text-faint">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{post.excerpt}</p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-text-muted transition-colors group-hover:text-accent">
                Read
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </motion.a>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
