import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export type SocialLink = { label: string; href: string };

type FooterProps = {
  ctaTitle: string;
  ctaHref: string;
  ctaLabel: string;
  socials: SocialLink[];
  copyright: string;
};

// Pied de page conforme à REGLES_DESIGN.md §5 :
// ligne haute 1 px, grand appel en serif, liens réseaux, copyright en mono.
export function Footer({ ctaTitle, ctaHref, ctaLabel, socials, copyright }: FooterProps) {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-16 md:py-24">
        <p className="font-serif text-[44px] leading-none md:text-[72px]">{ctaTitle}</p>
        <a
          href={ctaHref}
          className="focus-ring mt-6 inline-flex items-center gap-2 text-lg underline decoration-accent decoration-1 underline-offset-4 hover:decoration-2"
        >
          {ctaLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>

        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Réseaux sociaux">
            {socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring label-mono text-muted-foreground transition-colors duration-200 ease-soft hover:text-foreground"
                >
                  {s.label}
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="label-mono text-muted-foreground">{copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
