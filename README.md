# l3_projet_grenoble — Apprendre le C#

Site web interactif d'apprentissage du langage **C# (.NET)**, hébergé sur **GitHub Pages**.

🌐 **Site en ligne :** https://program132.github.io/l3_projet_grenoble/

## Fonctionnalités

- **Parcours progressif en 6 modules** : des bases du langage jusqu'à la POO, LINQ et la programmation asynchrone (`async` / `await`).
- **Exemples de code C# avec coloration syntaxique** et bouton de copie rapide.
- **Quiz interactifs** à la fin de chaque module avec correction détaillée et explications.
- **Défis de code** interactifs avec indices et solutions commentées.
- **Suivi de progression** sauvegardé localement dans le navigateur (`localStorage`).
- **Aide-mémoire C#** et recherche rapide dans les leçons.
- **Thème sombre / clair** et interface responsive.

## Structure du projet

```text
l3_projet_grenoble/
├── index.html      # Structure principale du site
├── styles.css      # Design system (thème sombre/clair, responsive)
├── lessons.js      # Contenu pédagogique C#, quiz, défis et aide-mémoire
├── app.js          # Logique interactive, coloration syntaxique et progression
├── .nojekyll       # Désactive Jekyll pour un déploiement statique direct sur GitHub Pages
└── README.md       # Documentation du projet
```

## Lancer en local

Ouvrez simplement `index.html` dans votre navigateur, ou utilisez un petit serveur statique local :

```bash
python -m http.server 8000
```
