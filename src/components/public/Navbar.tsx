"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ThemeToggle";

export type NavLink = { label: string; href: string };

type NavbarProps = {
  brand: string;
  links: NavLink[];
};

// Navigation conforme à REGLES_DESIGN.md §5 :
// barre fixe 64 px, fond à 85 % + flou léger, liens en mono (inspiré d'Origin's Concept),
// menu burger plein écran sur mobile avec liens en serif 32 px.
export function Navbar({ brand, links }: NavbarProps) {
  const [open, setOpen] = useState(false);

  // Menu mobile : touche Échap pour fermer + blocage du défilement
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#contenu"
        className="label-mono sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        Aller au contenu
      </a>

      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-border bg-background/85 backdrop-blur-md">
        <Container className="flex h-full items-center justify-between">
          <Link href="/" className="focus-ring font-serif text-2xl leading-none">
            {brand}
          </Link>

          <nav aria-label="Navigation principale" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-ring label-mono text-muted-foreground transition-colors duration-200 ease-soft hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="focus-ring inline-flex size-10 items-center justify-center rounded-sm md:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </Container>
      </header>

      {open && (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 top-16 z-40 bg-background md:hidden motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
        >
          <nav aria-label="Navigation mobile">
            <Container>
              <ul className="flex flex-col pt-8">
                {links.map((link, i) => (
                  <li key={link.href} className="border-b border-border">
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="focus-ring flex items-baseline gap-4 py-5 font-serif text-[32px] leading-none"
                    >
                      <span className="label-mono text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Container>
          </nav>
        </div>
      )}
    </>
  );
}
