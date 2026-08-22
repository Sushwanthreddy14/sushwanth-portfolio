import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, GitFork } from "lucide-react";
import { projects } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Sushwanth Boyapally`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="flex flex-1 flex-col">
      <Nav />
      <main className="mx-auto flex-1 max-w-4xl px-6 py-16 sm:py-24">
      <Reveal>
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text"
        >
          <ArrowLeft size={15} />
          Back to work
        </Link>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-text-faint">
          {project.role && <span>{project.role}</span>}
          {project.role && project.timeline && <span>·</span>}
          {project.timeline && <span>{project.timeline}</span>}
        </div>

        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-bg-elevated px-3 py-1 font-mono text-xs text-text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {(project.repo || project.href) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-border-strong"
              >
                <GitFork size={15} />
                View repo
              </a>
            )}
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#0a0a0c] transition-transform hover:-translate-y-0.5"
              >
                Visit live site
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <ProjectMedia project={project} large />
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-[1.3fr_1fr]">
        <div className="space-y-10">
          {project.problem && (
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">The problem</p>
              <p className="mt-3 text-lg leading-relaxed text-text-muted">{project.problem}</p>
            </Reveal>
          )}

          {project.longDescription && (
            <Reveal delay={0.05}>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">Overview</p>
              <p className="mt-3 leading-relaxed text-text-muted">{project.longDescription}</p>
            </Reveal>
          )}

          {project.outcome && (
            <Reveal delay={0.1}>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">Outcome</p>
              <p className="mt-3 leading-relaxed text-text-muted">{project.outcome}</p>
            </Reveal>
          )}
        </div>

        {project.features && project.features.length > 0 && (
          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-widest text-text-faint">Key features</p>
            <ul className="mt-4 space-y-3">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>

      {more.length > 0 && (
        <div className="mt-24 border-t border-border pt-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-text-faint">More projects</p>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {more.map((p) => (
              <Reveal key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group block rounded-xl border border-border p-5 transition-colors hover:border-border-strong"
                >
                  <span className="font-display font-semibold">{p.title}</span>
                  <span className="mt-2 block text-sm text-text-muted line-clamp-2">{p.description}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-text-faint transition-colors group-hover:text-accent">
                    View project
                    <ArrowUpRight size={12} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      )}
      </main>
      <Footer />
    </div>
  );
}
