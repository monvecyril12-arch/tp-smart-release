Checklist de publication — TP Smart

1) Pré-requis
- Avoir accès au dépôt GitHub et permissions de créateur de release.
- Avoir installé `gh` (GitHub CLI) et être connecté : `gh auth login`.
- Avoir la clé OpenAI (si intégration IA en ligne) stockée en secret pour CI et localement en `OPENAI_API_KEY`.

2) Artefacts locaux
- Vérifier que les fichiers d'installation existent :
  - `src-tauri/target/release/bundle/nsis/TP Smart_1.0.0_x64-setup.exe`
  - `src-tauri/target/release/bundle/msi/TP Smart_1.0.0_x64_en-US.msi`

3) Publication GitHub Releases (automatique)
- Utiliser le script `tools/publish_artifacts.ps1` :

```powershell
# Exemple
.	ools\publish_artifacts.ps1 -Tag "v1.0.0" -Files @(
  "src-tauri\target\release\bundle\nsis\TP Smart_1.0.0_x64-setup.exe",
  "src-tauri\target\release\bundle\msi\TP Smart_1.0.0_x64_en-US.msi"
)
```

4) Publication manuelle/alternatives
- Télécharger les fichiers depuis `src-tauri/target/release/bundle` et créer la release via l'UI GitHub.
- Pour S3/FTP, configurer les scripts alternatives (non inclus par défaut).

5) Play Store / Android
- Préparer un Android App Bundle signé.
- Créer la fiche Play Console, uploader l'APK/AAB, remplir les assets et déclarations.

6) Post-release
- Mettre à jour `README.md` et la landing page avec les liens de téléchargement.
- Envoyer les notes de release aux utilisateurs (mailing, réseaux, Slack).
