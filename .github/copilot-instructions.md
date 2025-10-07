# Copilot Instructions for Compagnon TP

## Aperçu du projet
- **Compagnon TP** est une application de gestion de chantiers BTP, construite avec **React + TypeScript + Vite** pour le frontend et **Tauri** (Rust) pour l'emballage desktop multiplateforme.
- Le frontend (dossier `src/`) gère l'UI, la logique métier et la persistance locale (localStorage). Le backend Tauri (dossier `src-tauri/`) permet l'accès natif (fichiers, shell, dialogues, logs).

## Structure principale
- `src/` : Application React (composants, hooks, styles, logique métier)
- `src-tauri/` : Code Rust Tauri (plugins, configuration, build)
- `public/` : Assets statiques
- `index.html` : Point d'entrée HTML

## Workflows développeur
- **Démarrage en dev** : `npm run tauri:dev` (lance Vite + Tauri en mode dev)
- **Build production** : `npm run tauri:build` (build frontend + binaire desktop)
- **Frontend seul** : `npm run dev` (Vite seulement)
- **Aperçu build** : `npm run preview`
- **Rust** : Utilise Cargo via Tauri (pas de workflow Rust pur à lancer manuellement)

## Conventions et patterns
- **1 chantier maximum** en version gratuite (voir logique dans `App.tsx`)
- **Données** : Stockées dans `localStorage` sous la clé `TP_SITES`
- **Types** : Définis localement dans les fichiers (ex : `Site`, `Update` dans `App.tsx`)
- **UI** : Utilise Tailwind CSS (`src/index.css`, `tailwind.config.js`)
- **PDF** : Génération via `jspdf` (voir fonction `exportSitePDF` dans `App.tsx`)
- **Icons** : Utilise `lucide-react`
- **Thème** : Sombre/clair via class `dark` sur `<html>` (hook dans `App.tsx`)
- **Aucune API externe** : tout est local sauf fetch d'images pour PDF

## Intégrations et dépendances
- **Tauri plugins** : shell, dialog, fs, log (voir `src-tauri/src/lib.rs`)
- **ESLint** : Config avancée dans `eslint.config.js` (TypeScript, React, hooks, refresh)
- **TypeScript** : Config stricte (`tsconfig.app.json`, `tsconfig.node.json`)
- **Tailwind** : Config minimaliste, scanne `src/` et `index.html`

## Points d'attention
- **Pas de backend distant** : toute la logique et la persistance sont côté client/local
- **Export PDF** : attention à la gestion des images (fetch + FileReader)
- **Limites version gratuite** : hardcodées dans le code (voir `addSite` dans `App.tsx`)
- **Build Tauri** : nécessite que le build frontend soit prêt (`beforeBuildCommand` dans `tauri.conf.json`)

## Fichiers clés à consulter
- `src/App.tsx` : logique principale, patterns de données, UI
- `src-tauri/src/lib.rs` : initialisation des plugins Tauri
- `package.json` : scripts, dépendances
- `eslint.config.js`, `tailwind.config.js` : conventions de lint et de style
- `src-tauri/tauri.conf.json` : config build/packaging Tauri

---

Pour toute modification, respecter la séparation frontend (React) / backend natif (Tauri). Les workflows sont optimisés pour un développement rapide desktop multiplateforme.
