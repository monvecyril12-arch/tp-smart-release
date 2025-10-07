Compagnon TP — Quick dev README

Commandes utiles

- Démarrer le dev (foreground) :
  npm run dev

- Démarrer le dev et ouvrir le navigateur :
  npm run dev:open

- Démarrer le dev en arrière-plan (Windows PowerShell) :
  npm run start:dev:background

- Arrêter le dev background :
  npm run stop:dev

- Générer les assets Play Store (si besoin) :
  npm run generate:brand
  npm run zip:playstore

- Build web :
  npm run build

- Build Tauri desktop :
  npm run build:tauri

Notes
- Le dev server écoute sur 127.0.0.1:5173 par défaut. Si ton navigateur tente localhost:5174 et tombe en erreur, utilise explicitement http://127.0.0.1:5173/.
- Les scripts PowerShell pour démarrer/arrêter le serveur sont dans `scripts/`.
- Les assets Play Store se trouvent dans `public/brand` et dans `artifacts/playstore-assets.zip`.
