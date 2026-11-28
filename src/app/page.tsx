// Page TEMPORAIRE de démonstration des composants (étape 5).
// Les textes ci-dessous sont des contenus fictifs : ils viendront de la base
// de données (Admin) à l'étape 9. Cette page sera remplacée à l'étape 6.
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { ProjectCard } from "@/components/public/ProjectCard";

const demoLinks = [
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Parcours", href: "#parcours" },
  { label: "Contact", href: "#contact" },
];

function DemoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-12">
      <h2 className="label-mono text-muted-foreground">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar brand="Taylor Sylva." links={demoLinks} />

      <main id="contenu" className="flex-1 pt-16">
        <Container className="py-16">
          <p className="label-mono text-muted-foreground">Étape 5 · composants de base</p>
          <h1 className="mt-4 font-serif text-[44px] leading-none md:text-[88px]">
            Démo des <em className="text-accent">composants</em>
          </h1>

          <DemoBlock title="Boutons · normal">
            <div className="flex flex-wrap items-center gap-4">
              <Button>
                Voir mes projets <ArrowRight aria-hidden="true" />
              </Button>
              <Button variant="secondary">Télécharger mon CV</Button>
              <Button variant="text">Lien texte</Button>
            </div>
          </DemoBlock>

          <DemoBlock title="Boutons · désactivés">
            <div className="flex flex-wrap items-center gap-4">
              <Button disabled>Principal</Button>
              <Button variant="secondary" disabled>
                Secondaire
              </Button>
              <Button variant="text" disabled>
                Texte
              </Button>
            </div>
          </DemoBlock>

          <DemoBlock title="Boutons · liens">
            <div className="flex flex-wrap items-center gap-4">
              <Button href="#projets">Lien interne</Button>
              <Button href="https://example.com" variant="secondary">
                Lien externe
              </Button>
            </div>
          </DemoBlock>

          <DemoBlock title="Cartes de projet">
            <div id="projets" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ProjectCard
                title="Projet fictif A"
                slug="projet-a"
                shortDescription="Description courte de démonstration, limitée à deux lignes pour garder des cartes de même hauteur dans la grille."
                category="Website"
                year="2026"
                imageUrl="/demo/emet.webp"
                imageAlt="Capture d'écran du projet fictif A"
                technologies={["WordPress", "UX/UI", "SEO"]}
                demoUrl="https://example.com"
                codeUrl="https://example.com"
              />
              <ProjectCard
                title="Projet fictif B"
                slug="projet-b"
                shortDescription="Carte sans lien de code, pour vérifier l'affichage quand une information est absente."
                category="UX/UI"
                year="2026"
                imageUrl="/demo/savemeal.webp"
                imageAlt="Capture d'écran du projet fictif B"
                technologies={["Figma"]}
                demoUrl="https://example.com"
              />
            </div>
          </DemoBlock>
        </Container>
      </main>

      <Footer
        ctaTitle="Travaillons ensemble"
        ctaHref="#contact"
        ctaLabel="Me contacter"
        socials={[
          { label: "LinkedIn", href: "https://example.com/linkedin" },
          { label: "Instagram", href: "https://example.com/instagram" },
          { label: "TikTok", href: "https://example.com/tiktok" },
          { label: "Facebook", href: "https://example.com/facebook" },
          { label: "WhatsApp", href: "https://example.com/whatsapp" },
        ]}
        copyright="© 2026 Taylor Sylva"
      />
    </>
  );
}
