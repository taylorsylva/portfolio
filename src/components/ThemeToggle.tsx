"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

// Clé de stockage du thème choisi par le visiteur (lue aussi par le script de layout.tsx)
export const THEME_STORAGE_KEY = "theme";

// Bouton clair/sombre : ajoute ou retire la classe .dark sur <html>
// et mémorise le choix. Les deux icônes sont rendues et la bonne est
// affichée en CSS (dark:), ce qui évite tout décalage au chargement.
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // stockage indisponible (navigation privée) : le thème ne sera pas mémorisé
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Basculer entre le mode clair et le mode sombre"
      className={cn(
        "focus-ring inline-flex size-10 items-center justify-center rounded-sm text-foreground transition-colors duration-200 ease-soft hover:text-accent",
        className,
      )}
    >
      <Sun className="size-5 hidden dark:block" aria-hidden="true" />
      <Moon className="size-5 block dark:hidden" aria-hidden="true" />
    </button>
  );
}
