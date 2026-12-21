"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const KEY = "marie-theme";

/**
 * Light or dark. A visitor's own pick is kept in this browser; until they
 * pick, the site follows their system setting, live. The first paint is set
 * by the script in app/layout.tsx, so there's no flash of the wrong mode.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const read = (): Theme =>
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    // Sync with what the first-paint script chose.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(read());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {
        /* private browsing */
      }
      if (saved) return;
      const next: Theme = e.matches ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  function choose(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private browsing */
    }
    setTheme(next);
  }

  return (
    <div className="theme-toggle" role="group" aria-label="Colour mode">
      <button
        type="button"
        data-mode="light"
        aria-pressed={theme === "light"}
        aria-label="Light mode"
        title="Light mode"
        onClick={() => choose("light")}
      >
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </g>
        </svg>
      </button>
      <button
        type="button"
        data-mode="dark"
        aria-pressed={theme === "dark"}
        aria-label="Dark mode"
        title="Dark mode"
        onClick={() => choose("dark")}
      >
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <path d="M20.2 14.6A8.3 8.3 0 0 1 9.4 3.8a8.3 8.3 0 1 0 10.8 10.8z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
