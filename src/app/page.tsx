// Page TEMPORAIRE de vérification du design system (étape 4).
// Elle sera remplacée par la vraie page d'accueil à l'étape 6.
const swatches = [
  "bg-background",
  "bg-card",
  "bg-foreground",
  "bg-muted-foreground",
  "bg-border",
  "bg-accent",
  "bg-success",
  "bg-destructive",
  "bg-warning",
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 py-24">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
        Étape 4 · design system
      </p>
      <h1 className="mt-4 font-serif text-6xl leading-none">
        Titre en serif, <em className="text-accent">italique</em>
      </h1>
      <p className="mt-6 max-w-[68ch] text-lg leading-relaxed">
        Texte courant en Inter Tight. <span className="font-medium">Graisse 500.</span>
      </p>
      <div className="mt-10 flex flex-wrap gap-2">
        {swatches.map((s) => (
          <div key={s} className={`size-12 rounded-sm border ${s}`} title={s} />
        ))}
      </div>
    </main>
  );
}
