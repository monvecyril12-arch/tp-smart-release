# Compagnon TP — Play Store listing copy

Nom (max 30): Compagnon TP — Chantiers TP

Description courte (max 80):
Gestion de chantiers TP. Notes/Photos, PDF, calculs matériaux, lecture IA de plans. Premium dispo.

Description longue:
Compagnon TP est l’outil rapide et moderne pour vos chantiers Travaux Publics.

Fonctionnalités principales

* Création et suivi de chantiers (notes du jour, photos)
* Export PDF (rapports simples)
* Calculs matériaux (volumes, densités)
* Plans : import PDF/Image/DXF (IA en Premium)
* Assistant IA (fiches méthodes, Q/R sur plans)
* Thème sombre, UI fluide

Premium

* Chantiers illimités, PDF Pro
* Lecture IA de plans & **métrés DXF**
* Fiches méthodes illimitées
* Synchro cloud (à venir)

Pourquoi TP Smart ?

* Pratique sur terrain, rapide en bureau d’étude
* Pensé TP : AEP, assainissement, voirie, enrobés

---

Politique de confidentialité (résumé)

L’app stocke vos données en local par défaut. Aucune donnée n’est transmise à des serveurs sans action explicite. Les plans importés restent en local. Si un service IA externe est activé par l’utilisateur, une notice l’informe avant envoi.

Contact support: contact@tp-smart.app

## Publication rapide (Windows)

Pour publier rapidement les installateurs sur GitHub Releases depuis cette machine, utilisez le script PowerShell `tools\release_automatic.ps1`.

Exemple non-interactif (remplacez les chemins et valeurs) :

```powershell
# From project root (PowerShell v5.1)
$repo = 'OWNER/REPO'
$tag = 'v1.0.0'
$files = @(
    "$PWD\src-tauri\target\release\bundle\nsis\TP Smart_1.0.0_x64-setup.exe",
    "$PWD\src-tauri\target\release\bundle\msi\TP Smart_1.0.0_x64_en-US.msi"
)
& tools\release_automatic.ps1 -Repo $repo -Tag $tag -Files $files -GHToken '<YOUR_GITHUB_TOKEN>'
```

Options utiles :
- `-PfxPath` et `-PfxPassword` : pour signer avant upload. Si non fournis, la signature est ignorée.
- `-SkipSign` : forcer le passage sans tenter de signer.

Notes :
- Le script utilise `gh` (GitHub CLI). Si `gh` n'est pas dans le PATH, il tente `C:\\Program Files\\GitHub CLI\\gh.exe`.
- Pour un usage CI, préférez stocker `GITHUB_TOKEN` en secret et appeler le script avec `-GHToken`.
