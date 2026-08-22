"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { profile } from "@/data/site";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the mailto link next to it still works.
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">04 · Contact</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Let&apos;s build something worth talking about.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-text-muted">
            Open to new roles, collaborations, and interesting problems. The fastest way
            to reach me is email.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-stretch overflow-hidden rounded-full bg-accent">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0a0a0c] transition-colors hover:bg-black/5"
              >
                <Mail size={16} />
                {profile.email}
              </a>
              <button
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="flex items-center justify-center border-l border-black/15 px-4 text-[#0a0a0c] transition-colors hover:bg-black/5"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            {copied && (
              <span className="font-mono text-xs text-accent">Copied to clipboard</span>
            )}
            {profile.phone && (
              <a
                href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-border-strong"
              >
                <Phone size={15} />
                {profile.phone}
              </a>
            )}
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-border-strong"
              >
                {s.label}
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
