"use client";

import { useSyncExternalStore } from "react";

const KEY = "sundram-theme";

/** The theme is one attribute on <html>; this reads it and hears when it changes. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isLight = () => document.documentElement.getAttribute("data-theme") === "light";

/** Every visit opens dark, the site's own look. A switch to bright lasts for that visit only, so the next visit opens dark again. */
export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  function flip() {
    const next = isLight() ? "dark" : "light";
    if (next === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    try {
      sessionStorage.setItem(KEY, next);
    } catch {
      // A private window: the choice lasts for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={light ? "Switch to the dark theme" : "Switch to the bright theme"}
      title={light ? "Dark theme" : "Bright theme"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-cyan-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {light ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  );
}
