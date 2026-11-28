import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Script exécuté AVANT l'affichage : applique le thème mémorisé pour éviter
// un « flash » blanc en mode sombre. Contenu fixe (aucune donnée saisie).
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

// Polices autorisées par REGLES_DESIGN.md §3, hébergées dans src/fonts
// (licence SIL OFL, sous-ensemble latin) : aucun appel à Google au chargement.
const instrumentSerif = localFont({
  variable: "--font-instrument-serif",
  src: [
    { path: "../fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
});

const interTight = localFont({
  variable: "--font-inter-tight",
  src: [{ path: "../fonts/InterTight-Variable.woff2", weight: "400 500", style: "normal" }],
});

const jetbrainsMono = localFont({
  variable: "--font-jetbrains-mono",
  src: [{ path: "../fonts/JetBrainsMono-Regular.woff2", weight: "400", style: "normal" }],
});

// Métadonnées provisoires : elles viendront de la table `seo` (étape 9)
export const metadata: Metadata = {
  title: "Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning : le script ajoute la classe .dark avant React
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
