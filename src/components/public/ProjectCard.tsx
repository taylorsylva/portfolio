import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type ProjectCardProps = {
  title: string;
  slug: string;
  shortDescription: string;
  category: string;
  year: string;
  imageUrl: string;
  imageAlt: string;
  technologies: string[];
  demoUrl?: string | null;
  codeUrl?: string | null;
};

// Carte de projet conforme à REGLES_DESIGN.md §5 :
// image 16:10 → étiquette → titre serif → description (2 lignes) → technos → liens.
// Bordure 1 px, coins 4 px, aucune ombre ; survol = bordure accent + zoom image 1,03.
export function ProjectCard({
  title,
  slug,
  shortDescription,
  category,
  year,
  imageUrl,
  imageAlt,
  technologies,
  demoUrl,
  codeUrl,
}: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors duration-200 ease-soft hover:border-accent focus-within:border-accent">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-400 ease-soft motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="label-mono text-muted-foreground">
          {category} · {year}
        </p>
        <h3 className="mt-3 font-serif text-[22px] leading-[1.2] md:text-[28px]">
          {/* Le lien couvre toute la carte (after:absolute) pour un clic facile */}
          <Link
            href={`/projets/${slug}`}
            className="focus-ring after:absolute after:inset-0 after:content-['']"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-muted-foreground">{shortDescription}</p>

        {technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {technologies.map((tech) => (
              <li
                key={tech}
                className="label-mono rounded-sm border border-border px-2 py-1 text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {(demoUrl || codeUrl) && (
          <div className="relative z-10 mt-6 flex gap-6 pt-4 border-t border-border">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring label-mono inline-flex items-center gap-1 text-foreground hover:text-accent"
              >
                Démo <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            )}
            {codeUrl && (
              <a
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring label-mono inline-flex items-center gap-1 text-foreground hover:text-accent"
              >
                Code <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
