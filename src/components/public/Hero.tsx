import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconByName } from "@/lib/icons";
import { cn } from "@/lib/utils";

export type OrbitCard = {
  icon: string; // nom d'icône (voir src/lib/icons.ts)
  title: string;
  text: string;
};

export type HeroProps = {
  titleLine1: string;
  titleLine2: string; // affichée en italique couleur accent
  tagline: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  photoUrl: string;
  photoAlt: string;
  orbitCards: OrbitCard[]; // 3 cartes attendues
  badgeText: string;
};

// Positions des 3 cartes en orbite (ordinateur) dans un repère de 880 × 540 px,
// avec le halo centré en (440, 260) et de rayon 170.
// Les classes sont écrites en entier : Tailwind ne détecte pas les noms construits dynamiquement.
const orbitLayout = [
  { box: "lg:left-0 lg:top-[30px] lg:-rotate-3 [animation-delay:0s]", line: { x1: 210, y1: 80, x2: 306, y2: 155 } },
  { box: "lg:right-0 lg:top-[215px] lg:rotate-2 [animation-delay:-2s]", line: { x1: 670, y1: 260, x2: 610, y2: 260 } },
  { box: "lg:left-[40px] lg:top-[385px] lg:rotate-3 [animation-delay:-4s]", line: { x1: 250, y1: 430, x2: 313, y2: 373 } },
];

function OrbitCardItem({ card, className }: { card: OrbitCard; className?: string }) {
  return (
    <div className={cn("w-[210px] rounded-md border border-border bg-card p-4", className)}>
      <IconByName name={card.icon} className="size-5 text-accent" aria-hidden="true" />
      <p className="mt-3 font-serif text-[22px] leading-none">{card.title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{card.text}</p>
    </div>
  );
}

/** Badge circulaire dont le texte tourne lentement (masqué sur mobile). */
function RotatingBadge({ text }: { text: string }) {
  return (
    <div className="absolute right-12 top-28 hidden size-24 lg:block" aria-hidden="true">
      <svg viewBox="0 0 96 96" className="size-full motion-safe:animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M48,48 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
        </defs>
        {/* textLength = circonférence (2π × 36 ≈ 226) : le texte fait exactement le tour */}
        <text className="fill-foreground font-mono text-[9px] uppercase">
          <textPath href="#badge-circle" textLength="224" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
    </div>
  );
}

// Section Hero conforme à REGLES_DESIGN.md §5 « Hero (composition) ».
export function Hero({
  titleLine1,
  titleLine2,
  tagline,
  primaryCta,
  secondaryCta,
  photoUrl,
  photoAlt,
  orbitCards,
  badgeText,
}: HeroProps) {
  const cards = orbitCards.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-grid pt-16 dark:bg-columns" aria-labelledby="hero-title">
      <RotatingBadge text={badgeText} />

      <Container className="flex flex-col items-center pt-20 pb-24 text-center md:pt-28">
        <h1 id="hero-title" className="font-serif text-[44px] leading-none md:text-[88px]">
          {titleLine1}
          <br />
          <em className="text-accent">{titleLine2}</em>
        </h1>

        <p className="mt-6 max-w-[68ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          {tagline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Button href={primaryCta.href}>
            {primaryCta.label} <ArrowRight aria-hidden="true" />
          </Button>
          <Button href={secondaryCta.href} variant="secondary">
            {secondaryCta.label} <Download aria-hidden="true" />
          </Button>
        </div>

        {/* Portrait + cartes en orbite */}
        <div className="relative mt-16 w-full lg:h-[540px] lg:max-w-[880px]">
          {/* Lignes fines reliant les cartes au halo (ordinateur uniquement) */}
          <svg
            viewBox="0 0 880 540"
            className="pointer-events-none absolute inset-0 hidden size-full stroke-border lg:block"
            aria-hidden="true"
          >
            {orbitLayout.slice(0, cards.length).map(({ line }, i) => (
              <line key={i} {...line} strokeWidth="1" />
            ))}
          </svg>

          {/* Halo cobalt + portrait noir et blanc */}
          <div className="relative mx-auto size-[280px] rounded-full border-[3px] border-accent p-3 md:size-[340px] lg:absolute lg:left-1/2 lg:top-[260px] lg:-translate-x-1/2 lg:-translate-y-1/2">
            <div className="relative size-full overflow-hidden rounded-full">
              <Image
                src={photoUrl}
                alt={photoAlt}
                fill
                priority
                sizes="(min-width: 768px) 316px, 256px"
                className="object-cover object-[50%_12%] grayscale contrast-110"
              />
            </div>
          </div>

          {/* Cartes : en orbite sur ordinateur, en ligne sur mobile/tablette */}
          <ul className="mt-10 flex flex-wrap justify-center gap-4 text-left lg:mt-0">
            {cards.map((card, i) => (
              <li
                key={card.title}
                className={cn("lg:absolute lg:motion-safe:animate-float", orbitLayout[i].box)}
              >
                <OrbitCardItem card={card} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
