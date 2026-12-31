"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { THEME_KEY, type Theme, themeColors } from "@/lib/theme";

const root = () => document.documentElement;
const current = (): Theme => (root().dataset.theme === "dark" ? "dark" : "light");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function apply(theme: Theme) {
  root().dataset.theme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", themeColors[theme]));
}

function saved(): string | null {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore<Theme>(subscribe, current, () => "light");

  useEffect(() => {
    apply(current());
    const system = matchMedia("(prefers-color-scheme: dark)");
    const followSystem = () => { if (!saved()) apply(system.matches ? "dark" : "light"); };
    // Keep other open tabs in step.
    const onStorage = (e: StorageEvent) => { if (e.key === THEME_KEY && (e.newValue === "light" || e.newValue === "dark")) apply(e.newValue); };
    system.addEventListener("change", followSystem);
    window.addEventListener("storage", onStorage);
    return () => {
      system.removeEventListener("change", followSystem);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function toggle() {
    const next = current() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // A second quick click skips the first fade, which is fine.
      document.startViewTransition(() => apply(next)).ready.catch(() => {});
    } else {
      apply(next);
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark mode"
      onClick={toggle}
      className={`relative flex items-center justify-center rounded-control text-muted transition active:scale-95 hover:text-ink ${className}`}
    >
      <Sun size={20} strokeWidth={1.5} aria-hidden="true" className="absolute transition duration-300 dark:scale-50 dark:-rotate-90 dark:opacity-0" />
      <Moon size={20} strokeWidth={1.5} aria-hidden="true" className="absolute scale-50 rotate-90 opacity-0 transition duration-300 dark:scale-100 dark:rotate-0 dark:opacity-100" />
    </button>
  );
}
