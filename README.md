# tp-smart (Compagnon TP)

Application desktop (React + Vite + Tauri) pour la gestion locale de chantiers BTP.

## Démarrer rapidement (local / Codespaces)

Prerequis locaux : Node 18+, npm, Rust & Tauri (si vous construisez le binaire).

Avec Codespaces (recommandé pour contribution sécurisée) :

1. Ouvrez le dépôt sur GitHub et cliquez sur **Code > Codespaces > New codespace on main**.
2. Le `devcontainer.json` du projet installe Node 18, exécute `npm install` et forward le port 5173.
3. Dans le Codespace :
   - Lancer le frontend : `npm run dev`
   - Builder la release Tauri (si Rust est configuré) : `npm run tauri:build`

Si vous travaillez localement :

```bash
git clone https://github.com/monvecyril12-arch/tp-smart.git
cd tp-smart
npm install
npm run dev
```

## Publication / Releases

Les installeurs Windows sont produits sous `src-tauri/target/release/bundle` après un build Tauri.
Un helper PowerShell est fourni : `tools/release_local_helper.ps1` pour créer une release GitHub et uploader les installateurs (lecture du token masquée).

## Ajouter des collaborateurs

1. Sur GitHub, ouvrez la page du dépôt : `Settings > Collaborators and teams`.
2. Utilisez l'onglet **Collaborators** pour rechercher par nom d'utilisateur ou e‑mail et ajouter un collaborateur.
3. Pour les organisations, ajoutez l'utilisateur à un team avec les permissions souhaitées.

## Codespaces / Paramètres de sécurité

- Le devcontainer est défini dans `.devcontainer/devcontainer.json`. Il installe les extensions recommandées (Prettier, ESLint).
- Pour fork/public contributions : utilisez Codespaces pour éviter d’exposer vos clés sur la machine hôte.

## Fichiers utiles

- `tools/release_local_helper.ps1` — helper PowerShell pour créer upload release (masqué)
- `tools/copilot_prompts.md` — prompts utiles pour Copilot Chat
- `RELEASE_NOTES.md`, `PLAY_STORE.md` — notes et instructions de publication

## Licence

Ajoutez un fichier `LICENSE` si vous souhaitez en définir une (MIT, Apache-2.0, ...).

---
Si vous voulez, j'ajoute un guide pas‑à‑pas en images pour créer un Codespace et lister les permissions nécessaires pour inviter des collaborateurs. Indiquez si vous préférez un guide UI ou la séquence de commandes GitHub CLI.
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
