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

---

## Mes 5 échecs analysés
_(à remplir au fil du projet : erreur, cause, comment je l'ai corrigée, ce que j'en retiens)_
