# Nexus-LAB — PWA

**Créons ce qui vous distingue.**  
Application web progressive mobile-first pour l'agence Nexus-LAB, sans base de données : toutes les conversions passent directement par WhatsApp (`22892718014`).

## Déploiement sur Vercel

Le projet est un site statique pur : **aucune commande de build n'est nécessaire**.

### Option 1 — CLI Vercel (recommandé)
```bash
cd NexusLAB
npx vercel --prod
```
Répondez simplement aux questions (Framework détecté : *Other / Static*, répertoire de sortie : `.`).

### Option 2 — Import Git
1. Pousser ce dossier sur GitHub / GitLab / Bitbucket.
2. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt.
3. Laisser les valeurs par défaut (Framework Preset : **Other**, Build Command : vide, Output Directory : `.`).
4. Cliquer sur **Deploy**.

`vercel.json` configure automatiquement :
- `cleanUrls` pour servir l'app à la racine `/`,
- `Cache-Control: no-cache` sur `sw.js` et `manifest.json` (mises à jour PWA immédiates),
- cache immuable sur les icônes,
- en-têtes de sécurité de base.

## Installation sur smartphone (PWA)
Vercel sert le site en **HTTPS**, condition requise pour le Service Worker :
- **Android / Chrome** : menu ⋮ → « Ajouter à l'écran d'accueil » ou bannière d'installation.
- **iOS / Safari** : bouton Partager → « Sur l'écran d'accueil ».

## Structure
```
index.html        # UI des 3 onglets + logo SVG + modale + bouton flottant
styles.css        # Charte Blanc & Violet, responsive mobile-first
app.js            # Navigation, filtres, Brief Express, liens WhatsApp, SW
manifest.json     # Configuration PWA
sw.js             # Service Worker (cache hors-ligne)
vercel.json       # Configuration de déploiement Vercel
icons/            # Icônes PNG 192, 512 et apple-touch-icon 180
```

## Mise à jour du numéro WhatsApp
Modifier la constante `WA_NUMBER` en haut de `app.js` et l'attribut `href` du lien `#waFloat` dans `index.html`, puis incrémenter `CACHE_NAME` dans `sw.js` avant redéploiement.
