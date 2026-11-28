# REGLES_DESIGN.md

> Identité visuelle du portfolio de Taylor Sylva. **Piste C : Hybride (Studio clair + Galerie nocturne).**
> L'IA DOIT lire ce fichier avant de produire la moindre interface et le respecter à la lettre.
> Statut : brouillon complet, à relire et valider par Taylor.

## 1. Identité et ambiance
- **Nom du portfolio :** Taylor Sylva — Référent Digital
- **Public visé :** recruteurs (agences web, entreprises qui cherchent un référent digital)
- **3 mots qui décrivent l'ambiance :** éditorial, précis, élégant
- **Inspirations :**
  1. **originsconcept.com** : fond papier avec grille fine, petites étiquettes en monospace, chiffres clés, boutons rectangulaires nets.
  2. **Concept « Lourve » (musée, vidéo de référence)** : grands titres en serif fin, lignes de colonnes verticales, halo circulaire autour du sujet, accent bleu cobalt.
  3. **Concept « Mindly » (landing page d'application)** : titre serif centré avec une 2e ligne en italique, portrait noir et blanc au centre, petites cartes qui flottent autour du sujet et sont reliées par des lignes fines, badge circulaire avec texte qui tourne. *Repris :* l'italique, le portrait central, les cartes en orbite et le badge tournant. *Non repris :* les ombres et les coins très arrondis, contraires à la section 10.
- **Ce que je ne veux surtout pas :** surcharge visuelle, dégradés criards, plus d'une couleur d'accent, ombres lourdes, animations qui distraient du contenu, un look « template WordPress » générique.

## 2. Couleurs (codes hexadécimaux)
Toutes les couleurs sont des variables CSS (tokens). Aucune autre couleur n'est autorisée.

| Rôle | Mode clair (Studio) | Mode sombre (Galerie) |
|---|---|---|
| Fond principal (`--bg`) | `#F3F2EE` papier | `#0A0A0B` noir profond |
| Fond secondaire / cartes (`--surface`) | `#FFFFFF` | `#141416` |
| Texte principal (`--text`) | `#0E0E0E` | `#EDEDEA` |
| Texte secondaire (`--text-muted`) | `#5A5A55` | `#9A9A95` |
| Lignes, bordures, grille (`--line`) | `#D6D5CF` | `#2A2A2D` |
| Couleur principale (`--primary`) | `#0E0E0E` (boutons pleins) | `#EDEDEA` |
| Couleur d'accent (`--accent`) liens, halo, mot mis en valeur | `#2448E6` cobalt | `#5B7FFF` cobalt clair |
| Succès | `#1F7A4D` | `#4CC38A` |
| Erreur | `#C2362B` | `#FF6B5E` |
| Avertissement | `#9A6200` | `#F0B429` |

- **Couleur secondaire :** le gris `--text-muted` (pas de 2e teinte colorée).
- **Règle de contraste :** texte normal ≥ 4,5:1, grand texte et éléments d'interface ≥ 3:1. Vérifié : `#2448E6` sur `#F3F2EE` ≈ 6:1 et `#5B7FFF` sur `#0A0A0B` ≈ 5,6:1.
- **Règle d'usage :** l'accent cobalt couvre au maximum environ 10 % de l'écran (liens, halo, 1 mot par titre, focus).
- **Admin, section Apparence :** l'admin peut choisir l'accent parmi ces 3 paires uniquement (clair / sombre) : Cobalt `#2448E6` / `#5B7FFF` (par défaut), Encre `#0E0E0E` / `#EDEDEA`, Terracotta `#B4441F` / `#E8794F`. Chaque paire a été vérifiée pour un contraste ≥ 4,5:1 sur son fond.

## 3. Typographie
- **Police des titres :** Instrument Serif (Google Fonts), graisse 400, italique autorisé pour mettre un mot en valeur.
- **Police du texte :** Inter Tight (Google Fonts).
- **Police des étiquettes :** JetBrains Mono, en MAJUSCULES, interlettrage 0,08em, taille 12 px (surtitres, dates, tags technos, numéros de section).
- **Tailles (mobile → ordinateur) :**
  - Titre 1 (hero) : 44 px → 88 px, interligne 1,0
  - Titre 2 (sections) : 32 px → 56 px, interligne 1,05
  - Titre 3 (cartes) : 22 px → 28 px, interligne 1,2
  - Texte : 16 px → 18 px, interligne 1,6
  - Petit texte : 14 px, interligne 1,5
  - Étiquette mono : 12 px
- **Graisses autorisées :** Instrument Serif 400 ; Inter Tight 400 et 500 ; JetBrains Mono 400.
- **Longueur maximale d'une ligne de texte :** 68 caractères (`max-width: 68ch`).
- **Admin, section Apparence :** polices de titre autorisées : Instrument Serif (par défaut) ou Space Grotesk 500. La police de texte reste Inter Tight.

## 4. Espacements et grille
- **Unité de base :** 8 px. Espacements autorisés : 4, 8, 16, 24, 32, 48, 64, 96, 128 px.
- **Largeur maximale du contenu :** 1200 px, centré.
- **Marges latérales :** 20 px (mobile), 32 px (tablette), 48 px (ordinateur).
- **Espace entre sections :** 96 px (mobile) et 128 px (ordinateur).
- **Grille :** 4 colonnes (mobile), 8 colonnes (tablette), 12 colonnes (ordinateur), gouttière 24 px.
- **Grille visible (signature) :** fines lignes verticales de colonnes en `--line` sur le fond du hero et des titres de section, plus un quadrillage léger de 32 px dans le hero en mode clair.
- **Points de rupture :** `sm` 640 px · `md` 768 px · `lg` 1024 px · `xl` 1280 px (valeurs Tailwind par défaut).

## 5. Composants
- **Boutons :** rectangulaires, coins 2 px, hauteur 48 px, padding horizontal 24 px, texte Inter Tight 500 16 px, icône flèche optionnelle.
  - *Principal :* fond `--primary`, texte `--bg`. Survol : fond `--accent`. Clic : `scale(0.98)`. Désactivé : opacité 40 %, curseur interdit.
  - *Secondaire :* fond transparent, bordure 1 px `--text`. Survol : fond `--text`, texte `--bg`.
  - *Texte :* lien souligné de 1 px en `--accent`. Survol : soulignement de 2 px.
- **Cartes de projet :** fond `--surface`, bordure 1 px `--line`, coins 4 px, **aucune ombre**. Structure : image 16:10 → étiquette mono (catégorie · année) → titre H3 serif → description courte (2 lignes max) → tags technos en mono → liens « Démo » et « Code ». Survol : la bordure passe en `--accent` et l'image zoome à 1,03.
- **Formulaires :** étiquette au-dessus du champ (Inter Tight 500 14 px), champ de 48 px de haut, bordure 1 px `--line`, coins 2 px, fond `--surface`. Focus : bordure `--accent` et anneau de 2 px. Erreur : bordure et message en couleur Erreur, sous le champ, avec une icône.
- **Navigation :** barre fixe en haut, 64 px, fond `--bg` à 85 % avec flou léger, ligne basse 1 px `--line`. Logo « Taylor Sylva. » en serif à gauche, liens en mono à droite, bouton thème clair/sombre. Mobile : menu burger qui ouvre un panneau plein écran avec les liens en serif 32 px.
- **Pied de page :** fond `--bg`, ligne haute 1 px `--line`. Grand appel « Travaillons ensemble » en serif, liens réseaux (Instagram, TikTok, Facebook, WhatsApp, LinkedIn), « © 2026 Taylor Sylva » en mono.
- **Signature, le halo :** cercle de 3 px en `--accent` derrière la photo du hero (inspiré de Lourve). Réutilisable en petit format comme puce de liste et sur la page 404.
- **Hero (composition) :** titre centré sur 2 lignes, la 2e en italique (« Je crée, j'expérimente / *et je partage le digital.* »), accroche, 2 boutons, puis portrait noir et blanc centré dans le halo (inspiré de Mindly).
- **Cartes en orbite :** 3 petites cartes autour du portrait, une par grande compétence (ex. : Web, SEO, UX/UI). Chacune a une icône Lucide, un titre et une ligne de texte. Fond `--surface`, bordure 1 px `--line`, coins 4 px, **aucune ombre**, légère inclinaison (−4° à +4°). Elles sont reliées au halo par des lignes de 1 px en `--line`. Sur mobile, elles passent en ligne sous le portrait, sans inclinaison. Leur contenu vient de l'admin (compétences mises en avant).
- **Badge tournant :** cercle de 96 px avec le texte « JE CRÉE · J'EXPÉRIMENTE · JE PARTAGE · » en mono 9 px (11 px ne tient pas sur un cercle de 96 px : 38 caractères pour ≈ 226 px de circonférence) qui tourne autour d'une étoile ou d'un point en `--accent`. Placé en haut à droite du hero, masqué sur mobile.

## 6. Images et icônes
- **Style des images :** photo de profil en noir et blanc, à fort contraste. Captures de projets réelles, en couleur, sans mockup chargé.
- **Rapport des images de projet :** 16:10 sur les cartes, 16:9 sur la page de détail.
- **Bibliothèque d'icônes unique :** Lucide (`lucide-react`), trait de 1,5 px. Icônes de réseaux sociaux : Simple Icons uniquement.
- **Textes alternatifs obligatoires** sur toutes les images. Une image décorative a `alt=""`.
- **Format :** WebP ou AVIF via `next/image`.

## 7. Animations et interactions
- **Animations autorisées :** apparition douce au défilement (fondu + glissement de 16 px vers le haut), zoom léger des images au survol, changement de couleur des bordures et boutons, rotation lente du badge tournant (1 tour en 20 s, seule animation continue autorisée), léger flottement des cartes en orbite (±4 px, 6 s).
- **Durée maximale :** 400 ms pour les transitions (200 ms pour les survols). Easing : `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Respect de `prefers-reduced-motion` :** toutes les animations sont désactivées, seuls les changements de couleur restent.

## 8. Accessibilité et performance
- **Contraste minimal :** WCAG AA, soit 4,5:1 pour le texte et 3:1 pour l'interface.
- **Navigation au clavier :** tous les éléments interactifs sont atteignables. Focus visible : anneau de 2 px en `--accent`, décalé de 2 px. Lien « Aller au contenu » en premier.
- **Poids maximal d'une image :** 300 Ko (200 Ko visé), 2 Mo maximum à l'envoi dans l'admin.
- **Score Lighthouse visé :** ≥ 90 en Performance, Accessibilité, Bonnes pratiques et SEO.

## 9. Ton éditorial
- **Langue du site :** français (anglais en bonus).
- **Ton des textes :** professionnel et chaleureux, phrases courtes et concrètes, pas de jargon inutile.
- **Personne utilisée :** « je ».

## 10. Interdits
L'IA n'a PAS le droit de :
- utiliser une couleur hors de la palette de la section 2, ou une couleur en dur au lieu d'une variable CSS ;
- utiliser une police autre que Instrument Serif, Inter Tight, JetBrains Mono (et Space Grotesk via l'admin) ;
- ajouter des dégradés, des ombres portées, des effets néon ou du glassmorphism (sauf le flou de la barre de navigation) ;
- utiliser plus d'une couleur d'accent sur un écran ;
- utiliser des coins arrondis de plus de 4 px (sauf le halo et les avatars) ;
- utiliser une autre bibliothèque d'icônes que Lucide et Simple Icons ;
- créer un composant sans respecter les sections 3, 4 et 5 ;
- ajouter une transition de plus de 400 ms (seules exceptions : badge tournant et flottement des cartes en orbite, section 7) ou une animation qui ignore `prefers-reduced-motion` ;
- écrire un texte de contenu en dur : tout contenu visible vient de la base de données (géré dans l'admin) ;
- supprimer ou modifier ce fichier sans demande explicite.
