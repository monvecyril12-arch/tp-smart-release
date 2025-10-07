<#
release_local_helper.ps1
<#
release_local_helper.ps1

But: helper local pour créer une release GitHub et y téléverser des artefacts depuis votre poste.

Usage (interactive):
  Ouvrez PowerShell dans la racine du projet et exécutez :
    .\tools\release_local_helper.ps1

Usage (CI / non-interactive):
  $env:GH_TOKEN = '<token>' ; .\tools\release_local_helper.ps1 -Repo 'owner/repo' -Tag 'v1.0.0' -Files @('.\\path\\a.exe')

Sécurité:
- Ne collez jamais de token dans un chat. Je ne peux pas accepter votre clé ici.
- Révoquez tout token accidentellement exposé.

Ce script :
- Préfère la variable d'environnement GH_TOKEN si définie.
- Sinon, demande un token en entrée masquée (Read-Host -AsSecureString).
- Gère un problème connu de PSReadLine en le supprimant temporairement si présent.
- Vérifie la présence des fichiers fournis.
- Crée la release si absente et téléverse les assets.
#>

Param(
    [string]$Repo = 'monvecyril12-arch/tp-smart-release',
    [string]$Tag = 'v1.0.0',
    # target branch/commit for the release (target_commitish). If empty, we'll try to detect the current branch.
    [string]$Commitish = '',
    [string[]]$Files = @(
        ".\src-tauri\target\release\bundle\nsis\TP Smart_1.0.0_x64-setup.exe",
        ".\src-tauri\target\release\bundle\msi\TP Smart_1.0.0_x64_en-US.msi"
    )
)

function Get-GHToken {
    if ($env:GH_TOKEN -and $env:GH_TOKEN.Trim().Length -ge 10) {
        Write-Host "Utilisation de GH_TOKEN depuis l'environnement."
        return $env:GH_TOKEN.Trim()
    }

    # Workaround PSReadLine crashing on some consoles when using Read-Host -AsSecureString
    try { if (Get-Module -Name PSReadLine -ErrorAction SilentlyContinue) { Remove-Module PSReadLine -ErrorAction SilentlyContinue } } catch {}

    $secure = Read-Host -Prompt "Token GitHub (entrée masquée)" -AsSecureString
    if (-not $secure) { throw "Aucun token fourni." }

    $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
}

function Validate-Files([string[]]$files) {
    $missing = @()
    foreach ($f in $files) { if (-not (Test-Path $f)) { $missing += $f } }
    if ($missing.Count -gt 0) { throw "Fichiers manquants:`n$($missing -join "`n")" }
}

function Test-Token($token) {
    $headers = @{ Authorization = "token $token"; 'User-Agent' = 'tp-smart' }
    try {
        $resp = Invoke-WebRequest -Uri 'https://api.github.com/user' -Headers $headers -Method Get -ErrorAction Stop
        $user = (ConvertFrom-Json $resp.Content).login
        $scopes = $resp.Headers['X-OAuth-Scopes'] -join ', '
        Write-Host "Authentifié en tant que : $user"
        if ($scopes) { Write-Host "Scopes: $scopes" }
        return $true
    } catch {
        Write-Host "Échec de l'authentification : $($_.Exception.Message)"
        return $false
    }
}

function Ensure-Release($repo, $tag, $headers, $commitish) {
    $releaseApi = "https://api.github.com/repos/$repo/releases/tags/$tag"
    try {
        return Invoke-RestMethod -Uri $releaseApi -Headers $headers -ErrorAction Stop
    } catch {
        Write-Host "Release $tag absente, création en cours..."
        $bodyHash = @{ tag_name = $tag; name = $tag; draft = $false; prerelease = $false }
        if ($commitish -and $commitish.Trim().Length -gt 0) { $bodyHash['target_commitish'] = $commitish }
        $body = $bodyHash | ConvertTo-Json
        $createUrl = "https://api.github.com/repos/$repo/releases"
        return Invoke-RestMethod -Method Post -Uri $createUrl -Headers $headers -Body $body -ErrorAction Stop
    }
}

function Upload-Asset($upload_url, $filePath, $token) {
    if (-not (Test-Path $filePath)) { throw "Fichier introuvable: $filePath" }
    $base = $upload_url -replace '\{\?name,label\}', ''
    $name = [System.IO.Path]::GetFileName($filePath)
    $u = "$base?name=$([System.Web.HttpUtility]::UrlEncode($name))"
    Write-Host "Téléversement $name -> $u"
    # Use Invoke-WebRequest for binary upload
    Invoke-WebRequest -Method Post -Uri $u -Headers @{ Authorization = "token $token"; 'User-Agent'='tp-smart'; Accept='application/vnd.github+json' } -InFile $filePath -ContentType 'application/octet-stream' -ErrorAction Stop
}

try {
    $ghToken = Get-GHToken
    if (-not $ghToken -or $ghToken.Trim().Length -lt 10) { throw "Token invalide ou trop court." }

    if (-not (Test-Token $ghToken)) { throw "Impossible d'authentifier le token fourni." }

    Write-Host "Repo: $Repo`nTag: $Tag"

    # Detect commitish/branch if not provided
    if (-not $Commitish -or $Commitish.Trim().Length -eq 0) {
        try {
            $detected = (git rev-parse --abbrev-ref HEAD 2>$null).Trim()
            if ($detected -and $detected -ne 'HEAD') { $Commitish = $detected }
            else { $Commitish = 'main' }
        } catch {
            # fallback
            $Commitish = 'main'
        }
    }
    Write-Host "Using target commitish: $Commitish"

    Validate-Files -files $Files

    $headers = @{ Authorization = "token $ghToken"; 'User-Agent' = 'tp-smart'; Accept = 'application/vnd.github+json' }

    # Ensure release: pass the target_commitish so API validates the branch/commit
    $release = Ensure-Release -repo $Repo -tag $Tag -headers $headers -commitish $Commitish
    Write-Host "Release disponible: $($release.html_url) (id: $($release.id))"

    foreach ($f in $Files) {
        Write-Host "Uploading: $f"
        Upload-Asset -upload_url $release.upload_url -filePath $f -token $ghToken
        Write-Host "Téléversé: $([System.IO.Path]::GetFileName($f))"
    }

    Write-Host "Tous les fichiers ont été téléversés. Release publique: $($release.html_url)"
    exit 0
} catch {
    Write-Host "Erreur: $($_.Exception.Message)"
    if ($_.Exception.Response -and $_.Exception.Response.StatusCode) {
        Write-Host "HTTP Status: $($_.Exception.Response.StatusCode)"
    }
    Write-Host "Vérifiez : scopes du token (repo: write & releases), accès au repo, SSO org si présent."
    exit 1
}
