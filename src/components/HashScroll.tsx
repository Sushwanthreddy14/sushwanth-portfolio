"use client";

import { useEffect } from "react";

// Next.js's built-in scroll-to-hash can miss on cross-page navigation into
// this animated page (e.g. from /work/[slug] back to /#work). This picks up
// the slack on mount.
export function HashScroll() {
  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return null;
}
