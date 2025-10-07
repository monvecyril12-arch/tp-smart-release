Release & Publish Guide

But court pour publier une nouvelle version localement

1) Mettre à jour la version dans package.json
2) Générer le build web:
   npm run build
3) Builder Tauri (Windows):
   npm run build:tauri
4) Le binaire/installeur est généré dans `src-tauri/target/release/bundle` (ex: `Compagnon TP_1.0.0_x64-setup.exe`)
5) Pour signer localement (si tu as un PFX):
   - Décode le PFX (si tu gardes base64):
     powershell -NoProfile -File .\scripts\decode_and_show_pfx.ps1
   - Utilise signtool.exe :
     signtool sign /f local_signcert.pfx /p <password> /tr http://timestamp.digicert.com /td sha256 /fd sha256 "path\to\installer.exe"
6) Crée le tag et pousse-le :
   git tag v1.0.0
   git push origin v1.0.0

CI: si tu as mis les secrets dans GitHub, la pipeline `release-signed.yml` signera et attachera l'artefact à la Release.

---

## Build Android (optionnel)
- Place ton keystore et encode-le en base64 :
   ```powershell
   $b = [Convert]::ToBase64String([IO.File]::ReadAllBytes('mykeystore.jks'))
   $b | clip
   # Ajoute dans GitHub Secrets : ANDROID_KEYSTORE_BASE64, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD, ANDROID_KEYSTORE_PASSWORD
   ```
- Le build Android (AAB) sera généré et attaché à la Release si secrets présents.

## Générer une clé premium (dev)
- Crée un fichier texte `premium.key` avec n'importe quelle chaîne (ex : `PREMIUM-TEST-1234`)
- Place-le dans le dossier de l'app ou charge-le via l'UI Paramètres

## Générer un snapshot ZIP
```powershell
powershell -NoProfile -File .\scripts\create_dev_snapshot.ps1
```
- Le ZIP sera dans `artifacts/dev-snapshot.zip`

## CI/CD
- Les workflows automatisent build, tests, signature, release, changelog, auto-labeling PR.
- Voir `.github/workflows/` et `CI_SECRETS.md` pour détails.
