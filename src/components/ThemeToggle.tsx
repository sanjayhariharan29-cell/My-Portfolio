"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("gazette-theme", next);
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted && theme === "dark"
          ? "Switch to light parchment edition"
          : "Switch to dark night edition"
      }
      className="no-print cursor-pointer border border-rule bg-transparent px-2.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.11em] text-ink transition-colors hover:bg-ink hover:text-paper"
    >
      {mounted ? (theme === "dark" ? "Day Edition" : "Night Edition") : "Night Edition"}
    </button>
  );
}
