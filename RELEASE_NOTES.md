# Release v1.0.0

Dates: 2025-10-03

Changements principaux
- Ajout d'une section Fournisseurs (matériaux & matériel) avec recherche et ajout local.
- Intégration de l'assistant IA (OpenAI) — clef gérée via env (voir `GUIDE_PUBLISHING.md`).
- Calculatrice TP complète intégrée (volumes, masses, compactage).
- Génération de PDF d'export chantier (jspdf).
- Build Tauri (Windows) : NSIS et MSI produits.

Artefacts
- src-tauri/target/release/bundle/nsis/Compagnon TP_1.0.0_x64-setup.exe
- src-tauri/target/release/bundle/msi/Compagnon TP_1.0.0_x64_en-US.msi
 - src-tauri/target/release/bundle/nsis/TP Smart_1.0.0_x64-setup.exe
 - src-tauri/target/release/bundle/msi/TP Smart_1.0.0_x64_en-US.msi

Notes de publication
- Le script `tools/publish_artifacts.ps1` peut uploader ces fichiers vers GitHub Releases (utilise `gh`).
 - Le script `tools/publish_artifacts.ps1` peut uploader ces fichiers vers GitHub Releases (utilise `gh`). Alternativement, utilisez le helper local : `tools/release_local_helper.ps1` qui lit le token masqué et uploade les artefacts.
- Pour Play Store / Android : assets/ et pack Android non générés automatiquement ici — besoin d'un compte Google Play et d'un bundle signé.

Suivi
- Voir `docs/RELEASE.md` pour la checklist complète et les étapes manuelles restantes (Play Store, mise à jour du site, signatures si nécessaires).