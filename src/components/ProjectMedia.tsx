"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { Project } from "@/data/site";

// Deterministic per-project accent gradient for the placeholder state
// (no real Math.random / Date usage — same slug always renders the same look).
function hueFromSlug(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 360;
  return h;
}

export function ProjectMedia({ project, large }: { project: Project; large?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  if (!project.videoUrl) {
    const hue = hueFromSlug(project.slug);
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-border ${
          large ? "h-64 sm:h-80" : "h-40"
        }`}
        style={{
          background: `linear-gradient(135deg, hsl(${hue} 40% 12%) 0%, hsl(${(hue + 60) % 360} 35% 8%) 100%)`,
        }}
      >
        <motion.div
          className="absolute h-32 w-32 rounded-full opacity-40 blur-2xl"
          style={{ background: `hsl(${hue} 90% 60%)` }}
          animate={{ x: [-20, 20, -20], y: [-10, 15, -10] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="relative font-display text-3xl font-semibold text-white/25">
          {project.title.slice(0, 2).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-border bg-black ${
        large ? "h-64 sm:h-80" : "h-40"
      }`}
      onMouseEnter={() => {
        videoRef.current?.play();
        setPlaying(true);
      }}
      onMouseLeave={() => {
        videoRef.current?.pause();
        setPlaying(false);
      }}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={project.videoUrl}
        poster={project.poster}
        muted
        loop
        playsInline
        preload="metadata"
      />
      {!playing && (
        <div className="absolute inset-0 grid place-items-center bg-black/20 transition-opacity group-hover:opacity-0">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-black">
            <Play size={18} fill="currentColor" />
          </span>
        </div>
      )}
    </div>
  );
}
