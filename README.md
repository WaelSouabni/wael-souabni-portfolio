# Wael Souabni — Portfolio

Portfolio professionnel statique de Wael Souabni, développeur Full Stack JavaScript / TypeScript à Djerba, Tunisie.

- Production : https://wael-souabni-portfolio.vercel.app/
- Dépôt : https://github.com/WaelSouabni/wael-souabni-portfolio

## Référencement (SEO)

- `robots.txt` autorise l'exploration du site, bloque uniquement `/api/` et référence le sitemap XML.
- `sitemap.xml` répertorie la page d'accueil et les études de cas publiques.
- La page d'accueil et les pages de projets déclarent leurs URL canoniques et autorisent l'indexation.
- Les pages de projets utilisent des métadonnées propres à chaque étude de cas et des données structurées.

### IndexNow

La clé publique de vérification IndexNow est publiée à la racine du site :

https://wael-souabni-portfolio.vercel.app/8f3c1a7d9e624b50a4d8c2f6710be935.txt

Le workflow GitHub Actions `.github/workflows/indexnow.yml` :
1. se déclenche après chaque push sur `master` (ou manuellement depuis GitHub Actions) ;
2. attend que Vercel serve la clé et le sitemap correspondant au commit ;
3. lit les URL du sitemap et les soumet à l'API IndexNow.

IndexNow notifie les moteurs participants qu'une URL a changé ; cela ne garantit ni son exploration ni son indexation. Google et Brave ne doivent pas être considérés comme directement couverts par cette soumission. Continuer à gérer Google via Search Console et à surveiller séparément la découverte dans Brave.

### Après une modification SEO

1. Vérifier les URL canoniques et les directives robots.
2. Mettre à jour `sitemap.xml` si une URL publique est ajoutée, supprimée ou déplacée.
3. Pousser les modifications sur `master`.
4. Vérifier le déploiement Vercel et l'exécution du workflow IndexNow dans l'onglet **Actions** du dépôt.

## Langues et pages du portfolio

- `/` : point d'entrée multilingue avec français comme contenu initial qui sélectionne la langue du navigateur lors de la première visite (anglais en secours pour les langues non prises en charge).
- `/fr/` : version française explicite.
- `/en/` : version anglaise statique, et `/ar/` : version arabe statique avec mise en page RTL.
- Les trois langues disposent d'une URL canonique propre, de balises hreflang et de pages d'études de cas indexables.
- Le choix manuel FR/EN/AR sélectionne une URL et reste mémorisé dans le navigateur. Le lien Auto réinitialise ce choix.
- Les deux CV FR/EN sont disponibles dans chaque langue. Aucun CV ancien n'est distribué.
- Les projets professionnels sont présentés sous des intitulés génériques sans noms de clients ni données confidentielles; les anciennes URL d'études de cas redirigent vers les pages renommées.
- Les pages principales sont des fichiers statiques: modifier les quatre fichiers (`index.html`, `fr/index.html`, `en/index.html`, `ar/index.html`) en parallèle pour une évolution de structure. Les études de cas correspondantes se trouvent sous `projets/`, `en/projets/` et `ar/projets/`.

## Optimisations Lighthouse — 31 décembre 2026

- Initialisation de la langue et du thème intégrée dans le document; aucun fichier bloquant pour la détection.
- Polices Inter et JetBrains Mono chargées sans bloquer le rendu; images WebP (JPEG publics conservés), cache Vercel.
- Le contenu de l’accueil s’affiche immédiatement; animations identiques avec travail réduit au repos (Snake, curseur, particules).
- Contrastes du thème clair renforcés, titres ordonnés et libellés de liens de projet descriptifs pour les technologies d'assistance.
- Les URL de langue, la préférence automatique et les deux CV sont conservés.
