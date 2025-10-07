CI secrets & autorisations nécessaires

Pour automatiser les builds signés et la publication des binaires (Windows/Android) et pour exécuter des opérations protégées en CI, ajoute ces secrets dans les paramètres du repository (Settings → Secrets → Actions).

Requis pour la signature Windows
- WINDOWS_SIGN_PFX_BASE64: Le fichier PFX encodé en base64 contenant le certificat de signature.
- WINDOWS_SIGN_PFX_PASSWORD: Le mot de passe du PFX.

Requis pour la signature Android
- ANDROID_KEYSTORE_BASE64: Le fichier keystore (JKS ou PKCS12) encodé en base64.
- ANDROID_KEY_ALIAS: L'alias de la clé.
- ANDROID_KEY_PASSWORD: Le mot de passe de la clé.
- ANDROID_KEYSTORE_PASSWORD: Le mot de passe du keystore.

Optionnels pour publication
- GITHUB_TOKEN (déjà présent en CI pour actions; utiliser un Personal Access Token si besoin de permissions supplémentaires)
- NUGET_API_KEY / MS_STORE_TOKEN / OTHER_STORE_CREDENTIALS: selon la cible de publication

Permissions recommandées pour le workflow
- Actions permission: read & write (pour créer releases et attacher artefacts si nécessaire)
- Repository: write (si tu veux créer releases via workflow)

Sécurité
- Ne partage jamais les secrets en clair. Stocke uniquement les valeurs encodées (base64) pour fichiers binaires et configure le workflow CI pour décoder au runtime.

Exemple usage dans un workflow (pseudo):
- name: Decode PFX
  run: echo "$WINDOWS_SIGN_PFX_BASE64" | base64 -d > signcert.pfx

- name: Sign installer
  run: signtool sign /f signcert.pfx /p $WINDOWS_SIGN_PFX_PASSWORD /tr ...

Examples and local testing
- Save a PFX as base64 encoded string (powershell):
  $b = [Convert]::ToBase64String([IO.File]::ReadAllBytes('mycert.pfx'))
  Write-Output $b | clip

- In CI, decode it at runtime (PowerShell example):
  $bytes = [System.Convert]::FromBase64String($env:WINDOWS_SIGN_PFX_BASE64)
  [System.IO.File]::WriteAllBytes('signcert.pfx', $bytes)

- A helper script is included at `scripts/decode_and_show_pfx.ps1` that reads the env var and writes `local_signcert.pfx`.

Encode keystore examples
- PowerShell (Windows):
  ```powershell
  $b = [Convert]::ToBase64String([IO.File]::ReadAllBytes('mykeystore.jks'))
  $b | clip
  # paste into GitHub Secret ANDROID_KEYSTORE_BASE64
  ```

- A helper to encode is included at `scripts/encode_keystore.ps1`.

Release workflow notes
- The `release-signed.yml` workflow can be triggered by creating a GitHub Release or via `workflow_dispatch` (Actions -> Run workflow).
- The workflow will attach signed installer(s) to a release using `softprops/action-gh-release`. Ensure the runner has access to `GITHUB_TOKEN` (default).

