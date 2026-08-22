"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Reads the theme the inline script in <head> already applied to <html>
    // before hydration — this is a one-time sync from that external DOM
    // attribute, not app state, so it can't be derived during render.
    const current = document.documentElement.getAttribute("data-theme");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (current === "light") setTheme("light");
    setMounted(true);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle color theme"
      className="grid h-10 w-10 place-items-center rounded-full border border-border text-text-muted transition-colors hover:border-border-strong hover:text-text cursor-pointer"
    >
      {mounted && theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
