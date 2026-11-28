import { createElement } from "react";
import {
  Globe,
  GraduationCap,
  PenTool,
  Search,
  Video,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

// Icônes choisissables par leur nom (texte enregistrable en base de données).
// Ajouter ici une icône Lucide pour la rendre disponible dans l'Admin.
export const icons = {
  globe: Globe,
  search: Search,
  "pen-tool": PenTool,
  video: Video,
  "graduation-cap": GraduationCap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

/** Affiche l'icône correspondant au nom (Globe si le nom est inconnu). */
export function IconByName({ name, ...props }: { name: string } & LucideProps) {
  return createElement(icons[name as IconName] ?? Globe, props);
}
