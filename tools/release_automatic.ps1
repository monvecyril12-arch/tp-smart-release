param(
    [Parameter(Mandatory=$true)]
    [string]$Repo,
    [Parameter(Mandatory=$true)]
    [string]$Tag,
    [Parameter(Mandatory=$true)]
    [string[]]$Files,
    [string]$GHToken = $env:GH_TOKEN,
    [string]$PfxPath = $null,
    [string]$PfxPassword = $null,
    [switch]$SkipSign
)

function Write-Log($msg){ Write-Host "[release_automatic] $msg" }

if (-not $GHToken) {
    Write-Log "Aucun token GitHub fourni. Le script tentera d'utiliser 'gh' authentifié localement."
}

# Optional signing
if (-not $SkipSign -and $PfxPath) {
    if (-not (Test-Path $PfxPath)) { throw "Fichier PFX introuvable : $PfxPath" }
    $signtool = "C:\\Program Files (x86)\\Windows Kits\\10\\bin\\x64\\signtool.exe"
    if (-not (Test-Path $signtool)) {
        Write-Log "signtool introuvable à $signtool. Le skipped sera ignoré."
    } else {
        foreach ($f in $Files) {
            Write-Log "Signage: $f"
            & "$signtool" sign /f $PfxPath /p $PfxPassword /tr http://timestamp.digicert.com /td sha256 /fd sha256 "$f" | Out-Null
            if ($LASTEXITCODE -ne 0) { Write-Log "Erreur lors de la signature de $f"; throw "signtool failed" }
        }
    }
} else {
    Write-Log "Signature skipped (ou PFX non fourni)."
}

# Ensure gh available
$gh = Get-Command gh -ErrorAction SilentlyContinue
if (-not $gh) {
    $possible = "C:\\Program Files\\GitHub CLI\\gh.exe"
    if (Test-Path $possible) { $gh = $possible } else { $gh = $null }
}

if (-not $gh) { throw "GitHub CLI 'gh' non trouvé. Installez-le ou fournissez un token et utilisez gh auth login." }

# Prepare env for non-interactive upload
if ($GHToken) { $env:GH_TOKEN = $GHToken }

Write-Log "Création ou récupération de la release pour tag $Tag sur $Repo"

# Create release if not exists
$release = & $gh release view $Tag --repo $Repo --json id,tagName -q . 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Log "Release $Tag non trouvée, création..."
    & $gh release create $Tag --repo $Repo --title "$Tag" --notes "Release automatisée $Tag" | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Échec création release" }
} else {
    Write-Log "Release $Tag existe déjà. Continuer..."
}

foreach ($f in $Files) {
    if (-not (Test-Path $f)) { Write-Log "Fichier introuvable, skip: $f"; continue }
    Write-Log "Uploading $f"
    & $gh release upload $Tag "$f" --repo $Repo --clobber
    if ($LASTEXITCODE -ne 0) { throw "Échec upload $f" }
}

Write-Log "Publication terminée."
