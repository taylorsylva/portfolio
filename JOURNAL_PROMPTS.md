# Journal de prompts

> Pour chaque étape importante : prompt initial → résultat → problème → prompt amélioré → résultat final → vérification.
> Livrable final : mes **10 meilleurs prompts** et **5 échecs analysés**.

---

## Étape 1 · Cadrage
- **Prompt initial :** « portfolio.taylorsylva.me y'a toutes mes infos, et dans le projet biolink y'a mon CV »
- **Résultat :** l'IA a lu le site et le CV, puis rédigé un brouillon de `CADRAGE.md` avec des points ❓ à décider.
- **Problème :** le prompt ne donnait ni le public visé, ni les projets phares, ni l'accroche. L'IA a dû poser des questions.
- **Prompt amélioré :** réponses précises (public : recruteurs ; 5 projets phares ; centres d'intérêt ; réseaux ; accroche « Je crée, j'expérimente et je partage le digital. »).
- **Résultat final :** `CADRAGE.md` validé.
- **Vérification :** relecture complète, plus aucun ❓ bloquant.
- **Leçon :** donner le contexte ET les décisions dès le premier prompt évite des allers-retours.

## Étape 2 · Identité visuelle
- **Prompt initial :** capture d'Origin's Concept + vidéo du concept Lourve + « Fais une proposition à partir de ces réf »
- **Résultat :** analyse des 2 références et 3 pistes illustrées (A Studio clair, B Galerie nocturne, C Hybride).
- **Problème :** il manquait un 3e site d'inspiration (exigé par le cahier des charges).
- **Prompt amélioré :** choix de la piste C + ajout de la référence Mindly.
- **Résultat final :** `REGLES_DESIGN.md` complet. Mindly a été adapté (ombres et coins arrondis refusés car contraires à mes interdits).
- **Vérification :** aucune case vide ; contrastes vérifiés (cobalt ≈ 6:1 en clair, ≈ 5,6:1 en sombre) ; contradiction entre la limite de 400 ms et le badge tournant détectée et corrigée.
- **Leçon :** une référence s'adapte à mes règles, on ne la copie pas.

## Étape 3 · Comptes et règles techniques
- **Prompt initial :** « j'ai les 3 » (GitHub, Vercel, Supabase)
- **Résultat :** `REGLES_PROJET.md`, `.gitignore`, ce journal, dépôt Git initialisé.
- **Problème :** _à compléter_
- **Vérification :** _à compléter_

## Étape 4 · Initialiser Next.js
- **Prompt initial :** « Aide-moi à écrire le prompt, je sais pas trop » (l'IA a proposé une structure commentée)
- **Prompt utilisé :**
```
Contexte : Je démarre la Phase B de mon portfolio. Le dossier contient
uniquement mes fichiers de règles et de cadrage, il n'y a encore aucun code.

Règles : Lis d'abord REGLES_DESIGN.md et REGLES_PROJET.md, et respecte-les.

Objectif : Initialise le projet Next.js dans ce dossier, avec le design
system configuré, sans créer aucune page.

Contraintes :
- Next.js (App Router) + TypeScript strict + Tailwind CSS + ESLint,
  dossier src/, comme dans la section 2 de REGLES_PROJET.md.
- Installe et initialise shadcn/ui.
- Crée toutes les couleurs de la section 2 de REGLES_DESIGN.md en
  variables CSS, avec les valeurs du mode clair ET du mode sombre
  (classe .dark), et branche-les sur Tailwind.
- Charge les 3 polices (Instrument Serif, Inter Tight, JetBrains Mono)
  avec next/font et crée les classes font-serif, font-sans et font-mono.
- Ne touche pas aux fichiers existants (.md, .gitignore).

Critères d'acceptation :
- npm run dev démarre sans erreur et npm run build passe.
- La page d'accueil par défaut affiche le fond papier #F3F2EE
  et le texte #0E0E0E.
- Si j'ajoute la classe .dark, le fond devient #0A0A0B.

Interdits :
- Ne crée aucune page, section ou composant pour l'instant.
- N'ajoute aucune couleur ni police hors de REGLES_DESIGN.md.
- N'installe aucune autre dépendance sans me le dire.

Quand tu as fini, explique-moi ce que tu as changé et comment le tester.
```
- **Résultat :** Next.js 16 + TypeScript strict + Tailwind v4 + shadcn/ui installés ; palette clair/sombre en variables CSS dans `globals.css` ; 3 polices chargées avec `next/font` ; page temporaire de vérification du design system.
- **Problèmes :**
  1. shadcn a créé un composant `button.tsx` alors que mon prompt interdisait les composants → supprimé (on le recréera stylé à l'étape 5).
  2. La page par défaut de Next.js utilisait des couleurs en dur (`bg-zinc-50`) → remplacée par une page de test qui n'utilise que mes tokens.
  3. Au 1er lancement, erreur 500 : « Can't resolve '@vercel/turbopack-next/internal/font/google/font' ». Cause : le téléchargement des polices Google a expiré (« Connection timed out ») → serveur relancé, ça a fonctionné.
  4. La version installée est Next.js **16** et non 15 → `REGLES_PROJET.md` mis à jour.
- **Vérification :** `npm run lint` et `npm run build` sans erreur ; dans le navigateur, fond `rgb(243,242,238)` = #F3F2EE, texte #0E0E0E ; avec `.dark` : fond #0A0A0B, accent #5B7FFF ; les 5 variantes de polices sont chargées.
- **Leçon :** citer les sections précises des fichiers de règles et donner des critères vérifiables (codes couleur) rend le prompt beaucoup plus fiable.

## Étape 5 · Composants de base (méthode CREATE)
- **Méthode :** CREATE = Character (rôle), Request (demande), Examples (exemples), Adjustments (contraintes), Type of output (format), Extras (bonus).
- **Ma contribution :** j'ai écrit le [E] Examples : les liens de navigation en monospace, comme sur Origin's Concept.
- **Prompt utilisé :**
```
[C] Tu es un développeur front-end senior, expert en Next.js, Tailwind
et design systems accessibles.

[R] Lis REGLES_DESIGN.md et REGLES_PROJET.md. Crée les composants de base
du site : Button (principal, secondaire, texte), ProjectCard, Container,
Navbar et Footer.

[E] Les liens de navigation sont en monospace, comme sur originsconcept.com.
Inspire-toi aussi de ses boutons rectangulaires et suis exactement la
section 5 de REGLES_DESIGN.md (tailles, états, coins).

[A] Utilise uniquement les classes Tailwind du tableau de REGLES_PROJET.md.
Coins de 4 px maximum, aucune ombre. Navbar fixe avec menu burger sur
mobile et bouton clair/sombre. Accessibilité : focus visible, navigation
au clavier, aria-label sur les boutons-icônes. Les textes sont passés en
props (pas de contenu en dur). Ne crée aucune section de page.

[T] Un fichier par composant dans src/components/. Remplace la page de
test par une page de démonstration qui affiche chaque composant dans
tous ses états.

[E] Si une règle de design est ambiguë, pose-moi la question avant de
coder. À la fin, explique ce que tu as fait et comment le tester sur
mobile et sur ordinateur.
```
- **Résultat :** composants `Button` (3 variantes + liens + désactivé), `Container`, `ProjectCard`, `Navbar` (liens en mono, menu burger plein écran, Échap pour fermer), `ThemeToggle` (clair/sombre mémorisé), `Footer`, plus une page de démonstration.
- **Problèmes (bons candidats pour les « 5 échecs analysés ») :**
  1. **Les liens n'étaient pas en monospace.** Mes utilitaires CSS `label-mono` et `focus-ring` n'étaient pas générés. Diagnostic : j'ai compilé le CSS à part avec le CLI Tailwind (les règles y étaient), puis j'ai lu le code du plugin Tailwind pour Turbopack. Il cherche les classes depuis le dossier où le serveur est lancé (`process.cwd()`), donc `BioLink` au lieu de `portfolio`. Correction : `@import "tailwindcss" source("../..")` dans `globals.css`.
  2. **Encore l'erreur des polices Google** (téléchargement expiré) après le vidage du cache. Correction définitive : polices **auto-hébergées** dans `src/fonts` avec `next/font/local` (licence OFL). Bonus : plus rapide et aucun appel à Google pour les visiteurs.
  3. **`next-themes` causait une erreur dans la console** (« Encountered a script tag… », incompatibilité avec React 19). Remplacé par un mini-script dans `layout.tsx` + `ThemeToggle`. Une dépendance de moins.
- **Vérification :**
  - `tsc`, `lint` et `build` sans erreur ; console vide après rechargement.
  - Mesures dans le navigateur : liens de navigation en JetBrains Mono, majuscules, interlettrage 0,96 px (0,08em) ; boutons de 48 px avec coins de 2 px ; cartes avec coins de 4 px et sans ombre.
  - Mode sombre : bascule OK et **mémorisé** après rechargement.
  - Mobile (375 px) : burger visible, menu plein écran avec liens serif numérotés, Échap ferme le menu et débloque le défilement.
- **Leçon :** quand un style ne s'applique pas, isoler le problème (CSS compilé à part → OK) montre que la cause est l'outil, pas le code.

## Étape 6a · Section Hero
- **Ma contribution :** le [R] et le [A] construits avec une méthode (formule « verbe + quoi + où + source du contenu » ; chaque élément de ma section 5 transformé en contrainte vérifiable). Mes choix : boutons « Voir mes projets » / « Télécharger mon CV » (mon public = recruteurs) ; cartes en orbite Web, SEO, UX/UI.
- **Prompt utilisé :**
```
[C] Tu es un développeur front-end senior, expert en Next.js, Tailwind,
animations CSS accessibles et design éditorial.

[R] Lis REGLES_DESIGN.md et REGLES_PROJET.md. Crée le composant Hero
(src/components/public/Hero.tsx) et affiche-le en haut de la page
d'accueil, à la place de la démo. Tout son contenu est passé en props
(il viendra de l'Admin à l'étape 9) ; pour l'instant, utilise des
contenus fictifs dans page.tsx.

[E] Composition inspirée de Mindly (titre serif centré, 2e ligne en
italique, portrait au centre, cartes en orbite) et du halo de Lourve,
comme décrit dans la section 5 « Hero (composition) » de REGLES_DESIGN.md.

[A]
- Titre centré sur 2 lignes, la 2e en italique couleur accent :
  « Je crée, j'expérimente / et je partage le digital. »
- Sous le titre : une phrase d'accroche et 2 boutons :
  « Voir mes projets » (principal) et « Télécharger mon CV » (secondaire).
- Portrait noir et blanc centré dans le halo cobalt (cercle 3 px).
- 3 cartes en orbite autour du portrait : Web, SEO, UX/UI.
  Bordure 1 px, coins 4 px, aucune ombre, inclinées de −4° à +4°,
  reliées au halo par des lignes fines. Sur mobile : en ligne sous
  le portrait, sans inclinaison.
- Badge tournant « JE CRÉE · J'EXPÉRIMENTE · JE PARTAGE · » en haut
  à droite, 1 tour en 20 s, masqué sur mobile.
- Fond avec quadrillage léger de 32 px en mode clair.
- Animations désactivées si prefers-reduced-motion.
- Image optimisée avec next/image et texte alternatif.
- Ne modifie ni la Navbar, ni le Footer, ni les autres composants.

[T] Un composant Hero.tsx. Les icônes des cartes sont choisies par un
nom (texte) pour pouvoir être enregistrées en base plus tard.

[E] Si une règle est ambiguë, pose-moi la question. À la fin, explique
ce que tu as fait et comment le tester sur mobile et sur ordinateur.
```
- **Résultat :** composant `Hero` (titre 2 lignes avec italique cobalt, accroche, 2 boutons, portrait N&B dans le halo, 3 cartes en orbite reliées par des lignes fines, badge tournant, quadrillage de fond) + `IconByName` (icônes choisies par leur nom, prêt pour la base de données).
- **Problèmes :**
  1. **Classes Tailwind construites dynamiquement** (`` `lg:${c}` ``) : Tailwind ne les détecte pas, car il lit le code comme du texte. Correction : noms de classe écrits en entier.
  2. **Le texte du badge ne faisait pas le tour du cercle.** Calcul : 38 caractères en 11 px ≈ 310 px, alors que le cercle fait ≈ 226 px. Ma règle était physiquement impossible. Correction : 9 px + `textLength` ; `REGLES_DESIGN.md` mis à jour avec la justification.
  3. **Le quadrillage et l'anneau de focus n'apparaissaient pas.** Cause en 2 temps : (a) le plugin Turbopack de Tailwind 4.3.3 ignorait les règles imbriquées (`.dark &`, `&:focus-visible`) dans `@utility` ; (b) il gardait en cache l'ancienne version de `globals.css`. Diagnostic : comparaison avec le CLI Tailwind 4.3.5, qui générait bien les règles. Correction : règles à plat, focus visible déplacé dans `@layer base`, mise à jour vers Tailwind 4.3.5.
  4. **Quadrillage trop marqué** par rapport à ma règle (« léger ») → lignes à 50 % d'opacité.
  5. ESLint a refusé la création de composant pendant le rendu (`const Icon = getIcon(...)`) → remplacé par `IconByName`.
- **Vérification :**
  - `tsc` et `lint` sans erreur.
  - Ordinateur (1280 px) : composition conforme à la maquette Mindly / Lourve ; quadrillage visible et léger.
  - Mode sombre : colonnes verticales façon Lourve, boutons inversés lisibles.
  - Clavier : Tab → anneau cobalt de 2 px, décalé de 2 px.
  - Mobile (375 px) : badge masqué, cartes empilées sans inclinaison, aucun débordement horizontal.
- **Leçon :** une règle de design doit être réaliste. Le calcul de la circonférence a prouvé que « 11 px » était impossible, donc on corrige la règle ET on écrit pourquoi.

---

## Mes 5 échecs analysés
_(à remplir au fil du projet : erreur, cause, comment je l'ai corrigée, ce que j'en retiens)_
