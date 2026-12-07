# Ons Abid — Full Stack & AI Engineer

Portfolio multipage réalisé avec **Astro**, TypeScript et des composants `.astro`. Le point de départ est le template MIT de Sofiane Bahmed : https://github.com/Sofiane-Bahmed/portfolio-template. Son architecture et ses composants ont été simplifiés puis redessinés pour ce portfolio. Le texte, les métriques et les informations personnelles sont adaptés au CV fourni.

L’interface propose le français et l’anglais, avec un mode clair/sombre. Le thème est mémorisé dans le navigateur ; **la langue est portée par l’URL**, ce qui permet aux deux versions d’être indexées séparément.

## Lancer le site

    cd site
    npm install
    npm run dev

Puis ouvrir http://localhost:4321.

Pour vérifier la construction statique :

    npm run check   # types + parité FR/EN
    npm run build
    npm run preview

Le site généré se trouve dans `site/dist/`.

## Internationalisation et référencement

L’anglais est servi à la racine, le français sous `/fr/` :

| Anglais | Français |
| --- | --- |
| `/` | `/fr/` |
| `/projects/` | `/fr/projects/` |
| `/projects/<slug>/` | `/fr/projects/<slug>/` |
| `/about/` | `/fr/about/` |
| `/resume/` | `/fr/resume/` |
| `/contact/` | `/fr/contact/` |

Chaque page émet son `rel="canonical"`, des balises `hreflang` réciproques, un `x-default`, des métadonnées Open Graph et Twitter complètes, et des données structurées JSON-LD (`Person`, plus `BreadcrumbList` sur les pages internes).

`/sitemap.xml` est généré avec les alternates `xhtml:link` de chaque URL, et `/robots.txt` y renvoie.

La copie d’interface vit dans `site/src/data/ui.ts` derrière une seule interface `Copy` : si une chaîne manque dans une langue, `npm run check` échoue. La parité FR/EN est donc garantie par le compilateur.

## Publication sur GitHub Pages

Le workflow `.github/workflows/deploy-pages.yml` installe, contrôle les types, construit depuis `site/` et publie `site/dist/` à chaque push sur `main`. Dans **Settings → Pages**, choisir **GitHub Actions** comme source. L’adresse publiée est `https://ons-abid.github.io/`.

## Organisation du code

- `site/src/pages/` — les routes ; les fichiers sous `fr/` sont les versions françaises.
- `site/src/layouts/BaseLayout.astro` — le `<head>`, les métadonnées, le JSON-LD, l’en-tête et le pied de page.
- `site/src/components/pages/` — le corps de chaque page, écrit **une seule fois** et réutilisé par les deux langues.
- `site/src/components/` — en-tête, pied de page, carte projet, visuels, icônes.
- `site/src/data/` — contenu et copie d’interface.
- `site/src/lib/i18n.ts` — construction des chemins, URLs et alternates.
- `site/src/styles/global.css` — couleurs, typographie et composants visuels.

## Modifier le contenu

- Les projets et leurs résultats : `site/src/data/projects.ts`.
- Les textes anglais des études de cas : `site/src/data/project-english.ts`.
- L’expérience, la formation et les compétences : `site/src/data/profile.ts`.
- Les libellés d’interface dans les deux langues : `site/src/data/ui.ts`.
- Les couleurs et la typographie : `site/src/styles/global.css`.
- Le portrait et l’illustration du jumeau numérique : `site/src/assets/` (optimisés à la construction) ; `site/public/ons-abid.jpg` sert aussi d’image Open Graph.

Les visuels des projets sont des illustrations conceptuelles, pas des captures d’écran des applications. Les liens de dépôt sont omis tant que le dépôt public correspondant n’a pas été vérifié. Le PDF du CV n’est pas distribué par le site.

## Licence

Le code du template d’origine est distribué sous MIT ; voir LICENSE. Les contenus et fichiers personnels d’Ons Abid restent ses propres matériaux.
