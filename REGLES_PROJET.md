# REGLES_PROJET.md

> Règles techniques du portfolio de Taylor Sylva.
> L'IA DOIT lire ce fichier ET `REGLES_DESIGN.md` avant chaque tâche, et les respecter à la lettre.

## 1. Stack technique
| Domaine | Technologie | Rôle |
|---|---|---|
| Framework | Next.js 16 (App Router, Turbopack) + TypeScript (mode `strict`) | Pages publiques, admin, Server Actions. ⚠️ Version récente : lire `AGENTS.md` et `node_modules/next/dist/docs/` avant d'écrire du code Next.js |
| Style | Tailwind CSS v4 | Tokens de `REGLES_DESIGN.md` en variables CSS |
| Composants | shadcn/ui (personnalisé aux règles de design) | Boutons, formulaires, tableaux, dialogues |
| Validation | Zod | Schémas partagés client + serveur |
| Formulaires | React Hook Form + `@hookform/resolvers/zod` | Formulaires de l'admin |
| Base de données | Supabase (PostgreSQL) + RLS | Tout le contenu |
| Auth | Supabase Auth via `@supabase/ssr` | Connexion de l'unique admin |
| Fichiers | Supabase Storage | Photos, images de projets, CV |
| Icônes | `lucide-react` + Simple Icons (réseaux) | — |
| Anti-spam | Champ « honeypot » + limite de débit simple | Formulaire de contact |
| Versionnement | Git + GitHub | — |
| Hébergement | Vercel | Déploiement automatique depuis `main` |
| Outil de vibe coding | Claude Code | — |

## 2. Structure des dossiers
```
portfolio/
├── REGLES_DESIGN.md · REGLES_PROJET.md · CADRAGE.md · JOURNAL_PROMPTS.md · README.md
├── docs/                    rapport de sécurité, rapport Lighthouse, schéma BDD
├── supabase/
│   └── migrations/          fichiers SQL (tables, RLS, storage), numérotés
├── public/                  favicon, fichiers statiques uniquement
└── src/
    ├── app/
    │   ├── (public)/        page d'accueil, /projets/[slug]
    │   ├── admin/
    │   │   ├── login/       page de connexion (publique)
    │   │   └── (protected)/ toutes les pages de l'admin (une par module)
    │   ├── not-found.tsx    page 404
    │   └── layout.tsx
    ├── fonts/               polices auto-hébergées (woff2), chargées par next/font/local
    ├── components/
    │   ├── ThemeToggle.tsx  bouton clair/sombre
    │   ├── ui/              composants génériques (Button, Container, shadcn/ui)
    │   ├── public/          sections du site (Hero, About, Skills…)
    │   └── admin/           composants de l'admin
    ├── lib/
    │   ├── supabase/        client.ts (navigateur), server.ts (serveur), middleware.ts
    │   ├── validations/     schémas Zod, un fichier par module
    │   └── utils.ts
    ├── actions/             Server Actions, un fichier par module admin
    ├── types/               types TypeScript (dont types générés de Supabase)
    └── middleware.ts        protection des routes /admin
```

## 3. Conventions de code
- **Noms de fichiers :** composants en `PascalCase.tsx` (ex. `ProjectCard.tsx`), le reste en `kebab-case.ts`.
- **Composants :** composants serveur par défaut. `"use client"` uniquement s'il y a de l'interactivité, et le plus bas possible dans l'arbre.
- **Langue :** code (variables, fonctions, composants) en **anglais** ; commentaires, textes d'interface et messages de commit en **français**.
- **Noms des tables en base :** en français et en `snake_case`, comme dans le cahier des charges (`profil`, `competences`, `projets`, `experiences`, `liens_sociaux`, `messages`, `apparence`, `seo`).
- **Styles :** uniquement des classes Tailwind qui utilisent les tokens définis dans `src/app/globals.css`, jamais de couleur en dur (`bg-zinc-50`, `#fff`…) ni de `style={{}}` pour les couleurs.

  | Token REGLES_DESIGN.md | Classe Tailwind |
  |---|---|
  | Fond principal | `bg-background` |
  | Surface / cartes | `bg-card` |
  | Texte principal | `text-foreground` |
  | Texte secondaire | `text-muted-foreground` |
  | Lignes, bordures | `border-border` |
  | Bouton plein | `bg-primary text-primary-foreground` |
  | Accent cobalt | `text-accent`, `bg-accent`, `ring-ring` |
  | Succès / Erreur / Avertissement | `text-success`, `text-destructive`, `text-warning` |
  | Polices | `font-serif` (titres), `font-sans` (texte), `font-mono` (étiquettes) |
- **Lecture des données :** dans les composants serveur. **Écriture :** uniquement via des Server Actions.
- **Commits :** un commit par étape validée, au format `type: description` en français.
  Types : `feat` (fonctionnalité), `fix` (correction), `style` (design), `docs`, `chore` (config), `refactor`.
  Exemple : `feat: module admin des projets avec envoi d'images`.

## 4. Règles de sécurité
- **Aucun secret dans le code ni dans un prompt.** Les clés sont dans `.env.local` (jamais commité) et dans les réglages Vercel.
  - `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` : publiques par nature, protégées par la RLS.
  - La clé `service_role` n'est **jamais** utilisée côté navigateur ni préfixée par `NEXT_PUBLIC_`. Par défaut, on ne l'utilise pas du tout.
- `.env.example` liste les variables **sans leurs valeurs**.
- **RLS activée sur toutes les tables**, sans exception :
  - lecture publique : seulement le contenu publié (`projets.publie = true`) et les tables de contenu ;
  - écriture : seulement l'utilisateur authentifié ;
  - table `messages` : insertion publique (formulaire), lecture et suppression réservées à l'admin.
- **Accès admin protégé deux fois :** le `middleware.ts` redirige vers `/admin/login` sans session, ET chaque Server Action vérifie `supabase.auth.getUser()` avant d'agir.
- **Une seule inscription :** aucune page d'inscription publique. Les inscriptions sont désactivées dans Supabase après la création du compte admin.
- **Validation des saisies :** chaque formulaire est validé par Zod côté client ET côté serveur, avec le même schéma.
- **Envoi de fichiers :** images en JPG, PNG ou WebP uniquement, 2 Mo maximum ; CV en PDF uniquement, 5 Mo maximum. Le type est vérifié côté serveur.
- **Messages d'erreur :** génériques pour l'utilisateur (« Une erreur est survenue, réessaie. »). Le détail technique va uniquement dans les logs serveur.
- **XSS :** jamais de `dangerouslySetInnerHTML` avec du contenu saisi.

## 5. Règles de gestion du contenu
- **Tout contenu visible sur le site vient de la base de données** et peut être modifié dans l'admin. Aucun texte de contenu écrit en dur dans le code.
- Les tables `profil`, `apparence` et `seo` ont **une seule ligne**, qu'on modifie et qu'on ne supprime jamais.
- Les compétences, projets, expériences et liens sociaux ont un champ `ordre` pour être réordonnés.
- Un projet masqué (`publie = false`) n'apparaît **jamais** sur le site public, ni dans la liste ni sur sa page de détail (404).
- Chaque projet a un `slug` unique pour son URL (`/projets/emet`).
- **Toute suppression demande une confirmation** (boîte de dialogue).
- Chaque action de l'admin affiche un message de succès ou d'erreur.
- Après chaque modification dans l'admin, le site public est mis à jour (`revalidatePath`).
- L'apparence (accent, police des titres) n'accepte que les valeurs autorisées par `REGLES_DESIGN.md`.

## 6. Interdits
L'IA n'a PAS le droit de :
- modifier un autre module que celui demandé dans le prompt ;
- supprimer un fichier, une table ou des données sans confirmation explicite ;
- écrire une clé, un mot de passe ou un token dans le code, un commit ou la documentation ;
- désactiver la RLS ou créer une politique « tout le monde peut écrire » ;
- installer une nouvelle dépendance sans l'annoncer et la justifier ;
- changer la stack technique ou la structure des dossiers sans demande explicite ;
- ignorer une erreur TypeScript ou ESLint (`@ts-ignore`, `any`) pour « faire passer » le code ;
- considérer une tâche terminée sans expliquer ce qui a changé et comment le tester.
