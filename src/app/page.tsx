// Page d'accueil. Les contenus ci-dessous sont FICTIFS / TEMPORAIRES :
// ils viendront de la base de données (gérée dans l'Admin) à l'étape 9.
import { Navbar } from "@/components/public/Navbar";
import { Hero } from "@/components/public/Hero";
import { Footer } from "@/components/public/Footer";

const demoLinks = [
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Parcours", href: "#parcours" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <>
      <Navbar brand="Taylor Sylva." links={demoLinks} />

      <main id="contenu" className="flex-1">
        <Hero
          titleLine1="Je crée, j'expérimente"
          titleLine2="et je partage le digital."
          tagline="Référent digital à Dakar : je conçois des sites WordPress, je travaille leur référencement et je dessine des interfaces centrées sur l'utilisateur."
          primaryCta={{ label: "Voir mes projets", href: "#projets" }}
          secondaryCta={{ label: "Télécharger mon CV", href: "#cv" }}
          photoUrl="/demo/photo.webp"
          photoAlt="Portrait de Taylor Sylva, souriant, en chemise bleue"
          orbitCards={[
            { icon: "globe", title: "Web", text: "Sites WordPress sur mesure" },
            { icon: "search", title: "SEO", text: "Visibilité sur Google" },
            { icon: "pen-tool", title: "UX/UI", text: "Interfaces centrées utilisateur" },
          ]}
          badgeText="Je crée · J'expérimente · Je partage · "
        />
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
